import type { Messages } from "./id"

export const fr: Messages = {
  "language.label": "Langue",
  "language.id": "Bahasa Indonesia",
  "language.en": "English",
  "language.jp": "日本語",
  "language.fr": "Français",

  "common.or": "ou",
  "common.close": "Fermer",

  "auth.banner.workspace": "Modèle type",
  "auth.email.label": "E-mail",
  "auth.email.placeholder": "nom@domaine.com",
  "auth.password.label": "Mot de passe",
  "auth.password.show": "Afficher le mot de passe",
  "auth.password.hide": "Masquer le mot de passe",

  "login.metadata.title": "Connexion",
  "login.metadata.description": "Connectez-vous à votre compte VEXL.",
  "login.formLabel": "Formulaire de connexion",
  "login.title": "Connexion",
  "login.subtitle": "Utilisez l’e-mail et le mot de passe de votre compte VEXL.",
  "login.password.placeholder": "Saisissez votre mot de passe",
  "login.forgot": "Mot de passe oublié ?",
  "login.forgot.title": "Réinitialiser le mot de passe",
  "login.forgot.description":
    "La réinitialisation autonome par e-mail n’est pas encore disponible. Demandez au gestionnaire du compte de réinitialiser votre mot de passe, ou connectez-vous avec votre compte Google s’il est lié.",
  "login.hint":
    "Pas encore de compte ? Créez-en un sur la page d’inscription, puis connectez-vous ici.",
  "login.submit": "Se connecter",
  "login.submitBusy": "Vérification...",
  "login.noAccount": "Pas encore de compte ?",
  "login.noAccountLink": "Créer un compte",
  "login.banner.heading": "se connecter",
  "login.banner.description":
    "Développé avec Next.js + Shadcn/UI + Tailwind + Drizzle ORM + Postgres + Google OAuth",
  "login.banner.footer": "© 2027 Vexl",

  "register.metadata.title": "Inscription",
  "register.metadata.description": "Créez un compte VEXL.",
  "register.formLabel": "Formulaire d’inscription",
  "register.title": "Créer un compte",
  "register.subtitle":
    "Inscrivez-vous avec un e-mail et un mot de passe, ou avec un compte Google.",
  "register.password.placeholder": "Au moins {min} caractères",
  "register.confirm.label": "Confirmer le mot de passe",
  "register.confirm.placeholder": "Répétez votre mot de passe",
  "register.hint":
    "Le premier utilisateur inscrit dans cette base de données devient Superadmin.",
  "register.submit": "Créer le compte",
  "register.submitBusy": "Création du compte...",
  "register.hasAccount": "Vous avez déjà un compte ?",
  "register.hasAccountLink": "Connectez-vous ici",
  "register.banner.heading": "s'inscrire",
  "register.banner.description":
    "Développé avec Next.js + Shadcn/UI + Tailwind + Drizzle ORM + Postgres + Google OAuth.",
  "register.banner.footer": "© 2027 Vexl",

  "validation.email.required": "L’e-mail est obligatoire.",
  "validation.email.invalid":
    "Le format de l’e-mail n’est pas valide. Exemple : nom@domaine.com",
  "validation.password.required": "Le mot de passe est obligatoire.",
  "validation.password.min": "Le mot de passe doit contenir au moins {min} caractères.",
  "validation.confirm.required": "La confirmation du mot de passe est obligatoire.",
  "validation.confirm.mismatch": "Les mots de passe ne correspondent pas.",

  "error.login.failed":
    "Connexion impossible. Vérifiez votre e-mail et votre mot de passe, puis réessayez.",
  "error.register.failed": "Impossible de créer le compte. Réessayez dans un instant.",
  "error.google.loginFailed":
    "La connexion Google a échoué. Réessayez ou utilisez votre e-mail et votre mot de passe.",
  "error.google.registerFailed":
    "L’inscription Google a échoué. Réessayez ou utilisez votre e-mail et votre mot de passe.",
  "error.google.popupClosedLogin":
    "La fenêtre Google a été fermée ou a échoué. Réessayez si vous souhaitez vous connecter avec Google.",
  "error.google.popupClosedRegister":
    "La fenêtre Google a été fermée ou a échoué. Réessayez si vous souhaitez vous inscrire avec Google.",
  "error.network":
    "Le serveur est injoignable. Vérifiez votre connexion puis réessayez.",
  "error.logout.failed": "Déconnexion impossible. Réessayez dans un instant.",
  "error.google.notConfigured": "Google n’est pas configuré",
  "error.google.configHint":
    "Définissez GOOGLE_CLIENT_ID et NEXT_PUBLIC_GOOGLE_CLIENT_ID dans .env.local pour l’activer.",

  "dash.metadata.title": "Tableau de bord",
  "dash.metadata.description": "L’espace de travail VEXL.",
  "dash.signedIn": "Connecté",
  "dash.greeting": "Bonjour, {name}",
  "dash.fallbackName": "utilisateur VEXL",
  "dash.account.title": "Détails du compte",
  "dash.account.email": "E-mail",
  "dash.account.role": "Rôle",
  "dash.account.created": "Inscrit le",
  "dash.account.google": "Google lié",
  "dash.yes": "Oui",
  "dash.no": "Pas encore",
  "dash.note":
    "Cette page affiche uniquement les données de la session active. Le tableau de bord complet n’est pas encore construit.",
  "dash.logout": "Se déconnecter",
  "dash.loggingOut": "Déconnexion...",
  "api.invalid_origin": "Requête intersites refusée.",
  "api.invalid_body": "Le corps de la requête n’est pas un JSON valide.",
  "api.invalid_input": "L’e-mail et le mot de passe doivent être du texte.",
  "api.invalid_email": "Le format de l’e-mail n’est pas valide.",
  "api.invalid_password": "Le mot de passe doit contenir au moins {min} caractères.",
  "api.password_required": "Le mot de passe est obligatoire.",
  "api.account_not_found": "Compte introuvable. Créez-le d’abord sur la page d’inscription.",
  "api.account_inactive": "Ce compte est désactivé. Contactez le gestionnaire du compte.",
  "api.invalid_credentials": "L’e-mail ou le mot de passe ne correspond pas. Vérifiez les deux.",
  "api.email_exists": "Cet e-mail est déjà inscrit. Connectez-vous plutôt.",
  "api.invalid_google_token": "Le jeton Google est invalide ou expiré. Reconnectez-vous.",
  "api.google_email_unverified": "Ce compte Google n’a pas d’e-mail vérifié. Utilisez un autre compte Google.",
  "api.google_not_configured": "La connexion Google n’est pas configurée sur le serveur.",
  "api.database_unavailable": "Le service de base de données est indisponible. Réessayez plus tard.",
  "api.internal_error": "Une erreur serveur est survenue. Réessayez.",
  "api.unauthenticated": "La session est invalide ou terminée. Reconnectez-vous.",
  "api.invalid_credential": "Un justificatif Google est requis.",
}
