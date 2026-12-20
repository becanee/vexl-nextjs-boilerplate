import type { Messages } from "./id"

export const jp: Messages = {
  "language.label": "言語",
  "language.id": "Bahasa Indonesia",
  "language.en": "English",
  "language.jp": "日本語",
  "language.fr": "Français",

  "common.or": "または",
  "common.close": "閉じる",

  "auth.banner.workspace": "定型文",
  "auth.email.label": "メールアドレス",
  "auth.email.placeholder": "name@domain.com",
  "auth.password.label": "パスワード",
  "auth.password.show": "パスワードを表示",
  "auth.password.hide": "パスワードを非表示",

  "login.metadata.title": "ログイン",
  "login.metadata.description": "VEXL アカウントにログインします。",
  "login.formLabel": "ログインフォーム",
  "login.title": "ログイン",
  "login.subtitle": "VEXL アカウントのメールアドレスとパスワードを入力してください。",
  "login.password.placeholder": "パスワードを入力",
  "login.forgot": "パスワードをお忘れですか？",
  "login.forgot.title": "パスワードを再設定",
  "login.forgot.description":
    "メールによるセルフ再設定はまだ利用できません。アカウント管理者にパスワードの再設定を依頼するか、連携済みであれば Google アカウントでログインしてください。",
  "login.hint":
    "アカウントをお持ちでないですか？登録ページでアカウントを作成してから、ここでログインしてください。",
  "login.submit": "ログイン",
  "login.submitBusy": "確認中...",
  "login.noAccount": "アカウントをお持ちでないですか？",
  "login.noAccountLink": "アカウントを作成",
  "login.banner.heading": "サインイン",
  "login.banner.description":
    "Next.js + Shadcn/UI + Tailwind + Drizzle ORM + Postgres + Google OAuth を使用して構築",
  "login.banner.footer": "© 2027 Vexl",

  "register.metadata.title": "新規登録",
  "register.metadata.description": "VEXL アカウントを作成します。",
  "register.formLabel": "登録フォーム",
  "register.title": "アカウントを作成",
  "register.subtitle": "メールアドレスとパスワード、または Google アカウントで登録します。",
  "register.password.placeholder": "{min} 文字以上",
  "register.confirm.label": "パスワードの確認",
  "register.confirm.placeholder": "パスワードをもう一度入力",
  "register.hint": "このデータベースで最初に登録したユーザーが Superadmin になります。",
  "register.submit": "アカウントを作成",
  "register.submitBusy": "アカウントを作成中...",
  "register.hasAccount": "すでにアカウントをお持ちですか？",
  "register.hasAccountLink": "こちらからログイン",
  "register.banner.heading": "サインアップ",
  "register.banner.description":
    "Next.js + Shadcn/UI + Tailwind + Drizzle ORM + Postgres + Google OAuth を使用して構築。",
  "register.banner.footer": "© 2027 Vexl",

  "validation.email.required": "メールアドレスは必須です。",
  "validation.email.invalid":
    "メールアドレスの形式が正しくありません。例: name@domain.com",
  "validation.password.required": "パスワードは必須です。",
  "validation.password.min": "パスワードは {min} 文字以上で入力してください。",
  "validation.confirm.required": "パスワードの確認は必須です。",
  "validation.confirm.mismatch": "パスワードが一致しません。",

  "error.login.failed":
    "ログインできませんでした。メールアドレスとパスワードを確認して、もう一度お試しください。",
  "error.register.failed": "アカウントを作成できませんでした。しばらくしてからもう一度お試しください。",
  "error.google.loginFailed":
    "Google でのログインに失敗しました。もう一度お試しいただくか、メールアドレスとパスワードをご利用ください。",
  "error.google.registerFailed":
    "Google での登録に失敗しました。もう一度お試しいただくか、メールアドレスとパスワードをご利用ください。",
  "error.google.popupClosedLogin":
    "Google のポップアップが閉じられたか失敗しました。引き続き Google でログインする場合はもう一度お試しください。",
  "error.google.popupClosedRegister":
    "Google のポップアップが閉じられたか失敗しました。引き続き Google で登録する場合はもう一度お試しください。",
  "error.network": "サーバーに接続できません。接続を確認してからもう一度お試しください。",
  "error.logout.failed": "ログアウトできませんでした。しばらくしてからもう一度お試しください。",
  "error.google.notConfigured": "Google が設定されていません",
  "error.google.configHint":
    "有効にするには .env.local に GOOGLE_CLIENT_ID と NEXT_PUBLIC_GOOGLE_CLIENT_ID を設定してください。",

  "dash.metadata.title": "ダッシュボード",
  "dash.metadata.description": "VEXL ワークスペース。",
  "dash.signedIn": "ログイン済み",
  "dash.greeting": "こんにちは、{name}",
  "dash.fallbackName": "VEXL ユーザー",
  "dash.account.title": "アカウント情報",
  "dash.account.email": "メールアドレス",
  "dash.account.role": "役割",
  "dash.account.created": "登録日",
  "dash.account.google": "Google 連携",
  "dash.yes": "はい",
  "dash.no": "未連携",
  "dash.note":
    "このページは現在アクティブなセッションのデータのみを表示しています。完全なダッシュボードはまだ構築されていません。",
  "dash.logout": "ログアウト",
  "dash.loggingOut": "ログアウト中...",
  "api.invalid_origin": "クロスサイトのリクエストは拒否されました。",
  "api.invalid_body": "リクエストの本文が有効な JSON ではありません。",
  "api.invalid_input": "メールアドレスとパスワードはテキストで入力してください。",
  "api.invalid_email": "メールアドレスの形式が正しくありません。",
  "api.invalid_password": "パスワードは {min} 文字以上で入力してください。",
  "api.password_required": "パスワードは必須です。",
  "api.account_not_found": "アカウントが見つかりません。先に登録ページで作成してください。",
  "api.account_inactive": "このアカウントは無効化されています。アカウント管理者にお問い合わせください。",
  "api.invalid_credentials": "メールアドレスまたはパスワードが一致しません。もう一度ご確認ください。",
  "api.email_exists": "このメールアドレスはすでに登録されています。ログインしてください。",
  "api.invalid_google_token": "Google のトークンが無効か期限切れです。もう一度ログインしてください。",
  "api.google_email_unverified": "この Google アカウントには確認済みのメールアドレスがありません。別の Google アカウントをご利用ください。",
  "api.google_not_configured": "サーバーで Google ログインが設定されていません。",
  "api.database_unavailable": "データベースサービスを利用できません。しばらくしてからもう一度お試しください。",
  "api.internal_error": "サーバーでエラーが発生しました。もう一度お試しください。",
  "api.unauthenticated": "セッションが無効か終了しています。もう一度ログインしてください。",
  "api.invalid_credential": "Google の credential が必要です。",
}
