# Hira — page d'accueil (React)

Page d'accueil de Hira (messages de commande WhatsApp), portée en React + TypeScript avec Vite.
Le rendu est identique, au pixel près, à la version HTML d'origine.

## Lancer

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # site statique dans dist/
npm run preview    # voir le build
```

Il faut Node 20 ou plus récent.

## Organisation

```
src/
  components/
    layout/      Header, Footer, Section (jonction + révélation du texte), Junction
    hero/        Hero (titre, main et téléphone, signal)
    how/         HowItWorks et ses trois illustrations SVG
    developers/  Developers : requête d'exemple, code, simulation d'envoi sur téléphone
    tracking/    Tracking : suivi des envois
    usages/      Usages : numéro partagé ou numéro propre, conversations animées
    team/        Team : boîte de réception du portail
    pricing/     Pricing : forfaits, devises, tableau comparatif
    faq/         Faq
    auth/        SignUp (inscription), SignIn (connexion), AuthLayout, Field, Notice
    final/       FinalCta
    ui/          Accordion, Button, Bubble, SectionHead, icônes, logo
  hooks/         useHeroSignal, useTextReveal, useHeaderTint, useOnceVisible
  data/          textes et chiffres : liens, forfaits, requête d'exemple, conversations
  lib/           utilitaires de mouvement, couleurs, assemblage de classes
  styles/        tokens.css (palette et polices dans @theme), base.css (réinitialisation et quelques
                 images en data-URI), index.css (point d'entrée Tailwind)
```

## Pages d'inscription et de connexion

Adresses : `#/inscription` et `#/connexion` (routage par `#`, voir `src/lib/useRoute.ts`). Les boutons
de l'accueil y mènent. Les champs reprennent ceux du portail ; la validation se fait dans le navigateur.

Les formulaires **n'envoient rien** pour l'instant : branchez l'inscription et la connexion à votre
service dans `src/lib/auth.ts` (`submitSignUp`, `submitSignIn`). Les adresses du portail en ligne sont
dans `src/data/links.ts` (`portalRegister`, `portalLogin`).

## Styles

Tout le style passe par des classes utilitaires **Tailwind CSS v4** écrites dans les composants.
Il n'y a pas de feuille de style par composant.

- **Couleurs et polices** : définies une seule fois dans `src/styles/tokens.css` (`@theme`), puis
  utilisées par leur nom (`bg-brand`, `text-ink-a65`, `border-sage-90`…). Le canvas du héros les lit
  aussi, via `src/lib/colors.ts`.
- **Réinitialisation** : `src/styles/base.css` remplace le « preflight » de Tailwind (volontairement
  non importé) pour rester au pixel près de l'original.
- **CSS restant** : seulement ce que les classes ne savent pas écrire (images en data-URI comme la queue
  des bulles ou le fond des conversations, images d'arrière-plan) et les images clés des animations
  (`buzz`, `dt`, `aur`), déclarées dans `@theme`.
- **Boutons et bulles** : `ui/Button.tsx` (variantes) et `ui/Bubble.tsx` (socle des bulles de message).

## Mouvement

Les animations utilisent l'API Web Animations et `IntersectionObserver`, sans bibliothèque.
Avec `prefers-reduced-motion: reduce`, la page s'affiche directement dans son état final.
