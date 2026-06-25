# Atividade 2

Projeto de páginas web da atividade 2.

## GitHub e revisão automática

1. Crie um repositório no GitHub.
2. Adicione a secret `GEMINI_API_KEY` no repositório.
3. Envie este projeto com:

```bash
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git branch -M main
git push -u origin main
```

A cada push ou pull request, o workflow em `.github/workflows/gemini-review.yml` tentará revisar as mudanças com o Gemini.
