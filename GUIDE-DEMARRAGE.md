# Portfolio de CHAIBI JAHIDA

Site vitrine bilingue FR/EN, responsive, avec un espace d'administration privé basé sur Supabase.

## 1. Ouvrir le projet
1. Décompresse `portfolio-chaibi-jahida.zip`.
2. Ouvre le dossier dans Visual Studio Code.
3. Pour tester localement, installe l'extension **Live Server** dans VS Code.
4. Clique droit sur `index.html` puis **Open with Live Server**.

Sans configuration Supabase, le site public fonctionne avec le contenu de démonstration `content.default.json`. L'administration ne sera pas activée.

## 2. Activer l'administration sécurisée (gratuit, sous réserve des limites du fournisseur)
1. Crée un projet sur https://supabase.com/.
2. Dans **Project Settings > API**, copie le **Project URL** et la clé **anon/public**.
3. Ouvre `config.js` et colle ces valeurs :
   ```js
   window.SUPABASE_URL = "https://TON-PROJET.supabase.co";
   window.SUPABASE_ANON_KEY = "TA_CLE_ANON_PUBLIC";
   ```
   Ne colle jamais la clé `service_role` dans le site.
4. Dans Supabase, ouvre **SQL Editor** et exécute le contenu de `supabase/schema.sql`.
5. Dans **Authentication > Users**, crée ton utilisateur administrateur avec ton adresse e-mail et un mot de passe fort.
6. Ajoute le contenu initial dans la table `site_content` :
   - Ouvre **Table Editor > site_content > Insert row**.
   - Mets `id` à `1`.
   - Pour `content`, copie le contenu JSON du fichier `content.default.json` (l'objet entier avec les clés `fr` et `en`).
   - Enregistre.

La politique SQL permet la lecture publique et réserve les modifications aux utilisateurs connectés. Pour un portfolio personnel, ne crée pas de compte public et ne partage pas ton compte administrateur.

## 3. Utiliser l'espace administrateur
- Ouvre `admin.html`.
- Connecte-toi avec l'utilisateur créé dans Supabase.
- Modifie le JSON dans l'éditeur, puis clique **Enregistrer et publier**.
- Tu peux télécharger une sauvegarde JSON avant de modifier le contenu.

L'éditeur demande de respecter la syntaxe JSON. Pour ajouter un projet, duplique un objet projet dans `projects` en français et dans `projects` en anglais. Conserve les mêmes clés (`title`, `type`, `description`, `details`, `result`, `tools`, `image`).

## 4. Mettre le site en ligne gratuitement
Tu peux publier les fichiers statiques sur Netlify ou GitHub Pages. Pour un premier déploiement simple :
1. Crée un compte sur https://www.netlify.com/.
2. Dépose le dossier du site (les fichiers `index.html`, `admin.html`, `styles.css`, `app.js`, `config.js`, `content.default.json` et `assets/`) dans l'interface de déploiement manuel.
3. Une fois publié, teste le site public et `/admin.html`.
4. Dans Supabase > Authentication > URL Configuration, configure l'URL publique de ton site comme **Site URL**.

Le plan gratuit et ses quotas peuvent évoluer. Vérifie les conditions actuelles de Supabase et de Netlify avant publication.

## 5. À personnaliser avant diffusion
- Vérifie les dates de tes expériences et formations.
- Ajoute ton URL GitHub lorsqu'elle sera prête.
- Ajoute des captures d'écran réelles de tes projets SolidWorks. Les visuels actuels des projets sont volontairement abstraits : aucune photo de prototype n'est inventée.
- Ajoute ton CV PDF quand tu auras le fichier final. Aucun bouton de téléchargement de CV n'est affiché tant que le PDF n'est pas fourni.
- Vérifie les traductions anglaises et toutes les coordonnées avant d'envoyer le lien à une entreprise.

## Structure
- `index.html` : portfolio public.
- `styles.css` : design responsive.
- `app.js` : affichage bilingue et chargement du contenu.
- `content.default.json` : contenu initial FR/EN.
- `admin.html` : connexion et édition du contenu.
- `config.js` : configuration Supabase.
- `supabase/schema.sql` : table et règles d'accès.
- `assets/portrait-jahida.png` : photo fournie.
