# Portfolio de Berny Joseph

Version autonome du portfolio de Berny Joseph, préparée pour **GitHub Pages**.

Le site présente son profil pluridisciplinaire en informatique, génie logiciel, gestion informatisée des entreprises et gestion de projet. Les visuels et le CV PDF sont inclus dans `client/public/assets/`, afin que le site fonctionne sans dépendance aux URLs Manus.

## Publication sur GitHub Pages

Créez un dépôt public nommé exactement `loeny80.github.io`, puis importez le contenu de cette archive à la racine du dépôt. Le fichier `.github/workflows/deploy.yml` construira automatiquement le site à chaque envoi sur la branche `main`.

Dans GitHub, ouvrez ensuite **Settings → Pages** et sélectionnez **GitHub Actions** comme source de déploiement. Après l’exécution réussie de l’action, le site sera accessible à l’adresse :

`https://loeny80.github.io`

## Développement local

```bash
pnpm install
pnpm dev
```

Pour vérifier la compilation de production :

```bash
pnpm check
pnpm build
```

Le dossier publié par GitHub Pages est `dist/public`.

## Assets inclus

Le dossier `client/public/assets/` contient le monogramme BJ, les visuels des projets et le fichier `CV_Berny_Joseph.pdf`. Les références utilisées dans le code sont des chemins locaux commençant par `/assets/`.

## Personnalisation

Si vous utilisez un dépôt dont le nom est différent de `loeny80.github.io`, adaptez la propriété `base` dans `vite.config.ts` au chemin du dépôt, par exemple `/nom-du-depot/`. Pour le dépôt personnel `loeny80.github.io`, le chemin racine `/` est déjà adapté.
