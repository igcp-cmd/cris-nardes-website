# Como o site é publicado

Fluxo: **pull request → teste (staging) → aprovação → produção**.

1. Toda alteração entra por pull request. O GitHub roda o typecheck e o build (`ci.yml`).
2. O build do pull request é publicado no ambiente de **teste** (`deploy-staging.yml`). Confira o site no endereço de teste antes de aprovar. O ambiente de teste é marcado `noindex`.
3. Depois do merge no `main`, o workflow de produção (`deploy-production.yml`) fica aguardando a **aprovação manual** no ambiente `production` do GitHub. Só depois dela o site de produção é atualizado.

## Configuração necessária (uma vez)

Variáveis do repositório (Settings > Secrets and variables > Actions > Variables). Não são segredos:

| Variável | O que é |
| --- | --- |
| `STAGING_ROLE_ARN` | Papel da AWS que o GitHub assume para o teste |
| `STAGING_BUCKET` | Bucket S3 de teste |
| `STAGING_DISTRIBUTION_ID` | ID da distribuição CloudFront de teste |
| `PROD_ROLE_ARN` | Papel da AWS que o GitHub assume para a produção |
| `PROD_BUCKET` | Bucket S3 de produção |
| `PROD_DISTRIBUTION_ID` | ID da distribuição CloudFront de produção |

Não há chaves de acesso: o GitHub usa um papel temporário (OIDC). Nunca coloque senhas ou chaves no repositório, que é público.

Ambiente `production` (Settings > Environments): ativar **Required reviewers** com quem aprova a publicação.
Branch `main` (Settings > Branches): exigir pull request e o check `CI / checks` aprovado.

## Cache

- `index.html`: sem cache, para atualizações aparecerem na hora.
- `assets/*` (arquivos com hash no nome): cache de 1 ano.
- Demais arquivos (imagens, figurinhas): cache de 1 hora.
