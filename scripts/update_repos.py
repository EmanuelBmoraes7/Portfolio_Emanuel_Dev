#!/usr/bin/env python3
"""Gera assets/data/repos.json com os repositórios públicos do GitHub.

Roda no GitHub Actions (ver .github/workflows/update-repos.yml) e também
localmente:  python3 scripts/update_repos.py

Só usa a biblioteca padrão. Se existir GITHUB_TOKEN no ambiente, ele é usado
para evitar o limite de requisições da API anônima.
"""
import json
import os
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONFIG = ROOT / "scripts" / "repos-config.json"
OUTPUT = ROOT / "assets" / "data" / "repos.json"


def load_config():
    with CONFIG.open(encoding="utf-8") as f:
        return json.load(f)


def fetch_repos(user):
    """Busca todos os repositórios públicos do usuário (paginado)."""
    repos, page = [], 1
    while True:
        url = (
            f"https://api.github.com/users/{user}/repos"
            f"?per_page=100&type=owner&sort=pushed&page={page}"
        )
        req = urllib.request.Request(url, headers={
            "Accept": "application/vnd.github+json",
            "User-Agent": "portfolio-repo-sync",
        })
        token = os.environ.get("GITHUB_TOKEN")
        if token:
            req.add_header("Authorization", f"Bearer {token}")
        with urllib.request.urlopen(req, timeout=30) as resp:
            batch = json.load(resp)
        repos.extend(batch)
        if len(batch) < 100:
            return repos
        page += 1


def select(repos, config):
    """Aplica os filtros e devolve só os campos que o site usa."""
    exclude = {n.lower() for n in config.get("exclude", [])}
    hide_topic = config.get("hide_topic", "portfolio-hide")
    out = []
    for r in repos:
        name = r["name"]
        if r.get("private") or r.get("fork") or r.get("archived"):
            continue
        if config.get("skip_forks", True) and r.get("fork"):
            continue
        if name.lower() in exclude or hide_topic in (r.get("topics") or []):
            continue
        out.append({
            "name": name,
            "url": r["html_url"],
            "description": r.get("description") or "",
            "language": r.get("language") or "",
            "topics": r.get("topics") or [],
            "homepage": (r.get("homepage") or "").strip(),
            "pushed_at": r.get("pushed_at") or "",
            "created_at": r.get("created_at") or "",
        })
    out.sort(key=lambda x: x["pushed_at"], reverse=True)
    return out


def main():
    config = load_config()
    repos = select(fetch_repos(config["user"]), config)
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(repos, ensure_ascii=False, indent=2) + "\n"
    # Só reescreve se mudou, para o Actions não gerar commit à toa.
    if OUTPUT.exists() and OUTPUT.read_text(encoding="utf-8") == payload:
        print(f"Sem mudanças ({len(repos)} repositórios).")
        return 0
    OUTPUT.write_text(payload, encoding="utf-8")
    print(f"{OUTPUT.relative_to(ROOT)} atualizado ({len(repos)} repositórios).")
    return 0


if __name__ == "__main__":
    sys.exit(main())
