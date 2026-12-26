import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.49.1';

const SUPABASE_URL = 'https://ceblbpnwewsyrhehxjyn.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_0lWAFxVWRdYyTmvMoST9bA_8FNkj3M9';
const DEFAULT_REDIRECT_URL = window.location.origin + window.location.pathname;
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
function escapeHtml(str) { return String(str ?? "").replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch])); }

const FLAGS = {
    ma: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="12" fill="#c1272d"/><polygon points="9,3.3 9.7,5.5 12,5.5 10.1,6.8 10.8,9 9,7.6 7.2,9 7.9,6.8 6,5.5 8.3,5.5" fill="none" stroke="#006233" stroke-width="0.9"/></svg>`,
    fr: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="6" height="12" x="0" fill="#0055a4"/><rect width="6" height="12" x="6" fill="#fff"/><rect width="6" height="12" x="12" fill="#ef4135"/></svg>`,
    be: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="6" height="12" x="0" fill="#000"/><rect width="6" height="12" x="6" fill="#fae042"/><rect width="6" height="12" x="12" fill="#ed2939"/></svg>`,
    ca: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="4.5" height="12" x="0" fill="#ff0000"/><rect width="9" height="12" x="4.5" fill="#fff"/><rect width="4.5" height="12" x="13.5" fill="#ff0000"/><polygon points="9,2.6 9.8,4.6 11.4,4.3 10.5,5.8 12,6.4 9.7,7.1 9.5,9.2 8.5,9.2 8.3,7.1 6,6.4 7.5,5.8 6.6,4.3 8.2,4.6" fill="#ff0000"/></svg>`,
    ch: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="12" fill="#d52b1e"/><rect x="7.8" y="2.5" width="2.4" height="7" fill="#fff"/><rect x="5.5" y="4.8" width="7" height="2.4" fill="#fff"/></svg>`,
    us: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="12" fill="#b22234"/><path d="M0 1.8h18M0 3.7h18M0 5.5h18M0 7.4h18M0 9.2h18M0 11.1h18" stroke="#fff" stroke-width="0.95"/><rect width="7.5" height="6.5" fill="#3c3b6e"/></svg>`,
    gb: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="12" fill="#012169"/><path d="M0 0l18 12M18 0L0 12" stroke="#fff" stroke-width="2.2"/><path d="M0 0l18 12M18 0L0 12" stroke="#c8102e" stroke-width="1.2"/><path d="M9 0v12M0 6h18" stroke="#fff" stroke-width="3.6"/><path d="M9 0v12M0 6h18" stroke="#c8102e" stroke-width="2"/></svg>`,
    au: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="12" fill="#00008b"/><rect width="9" height="6" fill="#00008b"/><path d="M0 0l9 6M9 0L0 6" stroke="#fff" stroke-width="1.3"/><path d="M4.5 0v6M0 3h9" stroke="#fff" stroke-width="2.2"/><path d="M4.5 0v6M0 3h9" stroke="#ff0000" stroke-width="1.2"/><circle cx="13.5" cy="3" r="0.9" fill="#fff"/><circle cx="13.5" cy="9" r="0.9" fill="#fff"/><circle cx="11.2" cy="6.2" r="0.7" fill="#fff"/><circle cx="15.6" cy="5.5" r="0.7" fill="#fff"/><circle cx="13.5" cy="6.2" r="0.5" fill="#fff"/></svg>`,
    dz: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="9" height="12" x="0" fill="#006233"/><rect width="9" height="12" x="9" fill="#fff"/><circle cx="9.8" cy="6" r="2.7" fill="#d21034"/><circle cx="10.6" cy="6" r="2.1" fill="#fff"/><polygon points="9.8,4.6 10.2,5.6 11.2,5.6 10.4,6.2 10.7,7.2 9.8,6.6 8.9,7.2 9.2,6.2 8.4,5.6 9.4,5.6" fill="#d21034"/></svg>`,
    tn: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="12" fill="#e70013"/><circle cx="9" cy="6" r="3.4" fill="#fff"/><circle cx="9.5" cy="6" r="2.5" fill="#e70013"/><circle cx="10.2" cy="6" r="2" fill="#fff"/><polygon points="9.8,4.8 10.1,5.7 11,5.7 10.3,6.2 10.6,7.1 9.8,6.6 9,7.1 9.3,6.2 8.6,5.7 9.5,5.7" fill="#e70013"/></svg>`,
    sa: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="12" fill="#006c35"/><path d="M4 5.5h10M5.5 8h7" stroke="#fff" stroke-width="1.1" stroke-linecap="round"/></svg>`,
    es: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="3" y="0" fill="#aa151b"/><rect width="18" height="6" y="3" fill="#f1bf00"/><rect width="18" height="3" y="9" fill="#aa151b"/></svg>`,
    mx: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="6" height="12" x="0" fill="#006847"/><rect width="6" height="12" x="6" fill="#fff"/><rect width="6" height="12" x="12" fill="#ce1126"/><circle cx="9" cy="6" r="1.4" fill="#664c28"/></svg>`,
    co: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="6" y="0" fill="#fcd116"/><rect width="18" height="3" y="6" fill="#003893"/><rect width="18" height="3" y="9" fill="#ce1126"/></svg>`,
    ar: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="4" y="0" fill="#74acdf"/><rect width="18" height="4" y="4" fill="#fff"/><rect width="18" height="4" y="8" fill="#74acdf"/><circle cx="9" cy="6" r="1.3" fill="#f6b40e"/></svg>`,
    de: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="4" y="0" fill="#000"/><rect width="18" height="4" y="4" fill="#dd0000"/><rect width="18" height="4" y="8" fill="#ffce00"/></svg>`,
    at: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="4" y="0" fill="#ed2939"/><rect width="18" height="4" y="4" fill="#fff"/><rect width="18" height="4" y="8" fill="#ed2939"/></svg>`,
    it: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="6" height="12" x="0" fill="#009246"/><rect width="6" height="12" x="6" fill="#fff"/><rect width="6" height="12" x="12" fill="#ce2b37"/></svg>`,
    br: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="12" fill="#009b3a"/><polygon points="9,1.8 15.8,6 9,10.2 2.2,6" fill="#ffdf00"/><circle cx="9" cy="6" r="2.3" fill="#002776"/></svg>`,
    pt: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="7" height="12" x="0" fill="#006600"/><rect width="11" height="12" x="7" fill="#ff0000"/><circle cx="7" cy="6" r="2.2" fill="#ffdf00" stroke="#000" stroke-width="0.4"/></svg>`, jp: `<svg class="flag-icon" viewBox="0 0 18 12"><rect width="18" height="12" fill="#fff"/><circle cx="9" cy="6" r="3.4" fill="#bc002d"/></svg>`
};

const COUNTRY_LANGUAGES = [
    { code: "ma", name: "Morocco", lang: "ar" },
    { code: "fr", name: "France", lang: "fr" },
    { code: "be", name: "Belgium", lang: "fr" },
    { code: "ca", name: "Canada", lang: "en" },
    { code: "ch", name: "Switzerland", lang: "fr" },
    { code: "us", name: "United States", lang: "en" },
    { code: "gb", name: "United Kingdom", lang: "en" },
    { code: "au", name: "Australia", lang: "en" },
    { code: "dz", name: "Algeria", lang: "ar" },
    { code: "tn", name: "Tunisia", lang: "ar" },
    { code: "sa", name: "Saudi Arabia", lang: "ar" },
    { code: "es", name: "Spain", lang: "es" },
    { code: "mx", name: "Mexico", lang: "es" },
    { code: "co", name: "Colombia", lang: "es" },
    { code: "ar", name: "Argentina", lang: "es" },
    { code: "de", name: "Germany", lang: "de" },
    { code: "at", name: "Austria", lang: "de" },
    { code: "it", name: "Italy", lang: "it" },
    { code: "br", name: "Brazil", lang: "pt" },
    { code: "pt", name: "Portugal", lang: "pt" }
];

const UI_TEXT = {
    en: {
        dir: "ltr",
        categoriesTitle: "Categories",
        sortLabel: "Sort by:",
        searchPlaceholder: "Search brands...",
        signIn: "Sign In",
        myAccount: "My Account",
        profileMenu: "Profile Menu",
        backToCatalog: "← Back to catalog",
        createAccount: "Create an Account",
        authSubtitleSignup: "Join Go Find Me to save favorite brands and leave reviews.",
        authSubtitleSignin: "Welcome back! Sign in to access your profile and favorites.",
        usernamePlaceholder: "Username",
        emailPlaceholder: "Email",
        passwordPlaceholder: "Password",
        signUp: "Sign Up",
        alreadyAccount: "Already have an account?",
        needAccount: "Need an account?",
        totalReviews: "Total Reviews",
        verifiedReviews: "Verified Reviews",
        favoriteBrands: "Favorite Brands",
        noFavorites: "No favorite brands yet. Click the heart icon on any brand card or detail page!",
        accountSettings: "Account Settings",
        countryLabel: "Country",
        countryPlaceholder: "Search country...",
        saveChanges: "Save Changes",
        signOut: "Sign Out",
        verifiedBuyer: "✓ Verified Buyer",
        unverifiedReviewer: "Unverified",
        writeReview: "Write a Review",
        reviewPlaceholder: "Share your experience with this brand...",
        ratingLabel: "Rating (0–10):",
        verifiedCheckbox: "Verified purchase / account",
        postReview: "Post Review",
        visitSite: "Visit Official Site",
        addFav: "♡ Favorite",
        inFav: "♥ Favorited",
        visits: "Visits",
        listed: "Listed",
        globalRating: "Global Rating",
        verifiedScore: "Verified",
        unverifiedScore: "Unverified",
        noBrands: "No brands match your current filter.",
        allFilter: "All",
        verifiedFilter: "Verified only",
        sortRecent: "Most recent",
        sortHelpful: "Most helpful",
        sortHighest: "Highest rating",
        sortLowest: "Lowest rating",
        profileUpdated: "Profile updated!",
        avatarUpdated: "Avatar updated!",
        reviewPosted: "Review posted!",
        loginRequired: "Please sign in first.",
        resendVerification: "↻ Resend verification email",
        verificationSent: "Verification email sent! Check your inbox and spam folder.",
        emailNotVerified: "Please verify your email address before signing in. Check your inbox or click below to resend.",
        signupVerifyNotice: "Account created! Please check your email and click the verification link before signing in.",
        missingAuthFields: "Please fill in email and password.",
        shortPasswordError: "Password must be at least 6 characters.",
        catNames: {
            "All": "All",
            "Sports": "Sports",
            "Fashion": "Fashion",
            "Games": "Games",
            "Everyday Life": "Everyday Life",
            "Books": "Books",
            "Technology": "Technology",
            "Food": "Food"
        }
    },
    fr: {
        dir: "ltr",
        categoriesTitle: "Catégories",
        sortLabel: "Trier par :",
        searchPlaceholder: "Rechercher une marque...",
        signIn: "Connexion",
        myAccount: "Mon Compte",
        profileMenu: "Menu Profil",
        backToCatalog: "← Retour au catalogue",
        createAccount: "Créer un compte",
        authSubtitleSignup: "Rejoignez Go Find Me pour enregistrer vos marques favorites et publier des avis.",
        authSubtitleSignin: "Bon retour ! Connectez-vous pour accéder à votre profil et vos favoris.",
        usernamePlaceholder: "Nom d'utilisateur",
        emailPlaceholder: "Adresse e-mail",
        passwordPlaceholder: "Mot de passe",
        signUp: "S'inscrire",
        alreadyAccount: "Déjà un compte ?",
        needAccount: "Besoin d'un compte ?",
        totalReviews: "Avis totaux",
        verifiedReviews: "Avis vérifiés",
        favoriteBrands: "Marques favorites",
        noFavorites: "Aucune marque favorite pour le moment. Cliquez sur le cœur d'une marque !",
        accountSettings: "Paramètres du compte",
        countryLabel: "Pays",
        countryPlaceholder: "Rechercher un pays...",
        saveChanges: "Enregistrer",
        signOut: "Déconnexion",
        verifiedBuyer: "✓ Acheteur vérifié",
        unverifiedReviewer: "Non vérifié",
        writeReview: "Écrire un avis",
        reviewPlaceholder: "Partagez votre expérience avec cette marque...",
        ratingLabel: "Note (0–10) :",
        verifiedCheckbox: "Achat / compte vérifié",
        postReview: "Publier l'avis",
        visitSite: "Visiter le site officiel",
        addFav: "♡ Favori",
        inFav: "♥ Favori",
        visits: "Visites",
        listed: "Ajoutée",
        globalRating: "Note globale",
        verifiedScore: "Vérifié",
        unverifiedScore: "Non vérifié",
        noBrands: "Aucune marque ne correspond à vos filtres.",
        allFilter: "Tous",
        verifiedFilter: "Vérifiés uniquement",
        sortRecent: "Plus récents",
        sortHelpful: "Plus utiles",
        sortHighest: "Meilleure note",
        sortLowest: "Moins bonne note",
        profileUpdated: "Profil mis à jour !",
        avatarUpdated: "Avatar mis à jour !",
        reviewPosted: "Avis publié !",
        loginRequired: "Veuillez d'abord vous connecter.",
        resendVerification: "↻ Renvoyer l'e-mail de vérification",
        verificationSent: "E-mail de vérification envoyé ! Vérifiez votre boîte de réception et vos spams.",
        emailNotVerified: "Veuillez vérifier votre adresse e-mail avant de vous connecter. Consultez votre boîte mail ou renvoyez le lien.",
        signupVerifyNotice: "Compte créé ! Vérifiez votre boîte mail et cliquez sur le lien de confirmation avant de vous connecter.",
        missingAuthFields: "Veuillez renseigner l'e-mail et le mot de passe.",
        shortPasswordError: "Le mot de passe doit contenir au moins 6 caractères.",
        catNames: {
            "All": "Tout",
            "Sports": "Sports",
            "Fashion": "Mode",
            "Games": "Jeux",
            "Everyday Life": "Vie quotidienne",
            "Books": "Livres",
            "Technology": "Technologie",
            "Food": "Alimentation"
        }
    },
    ar: {
        dir: "rtl",
        categoriesTitle: "الفئات",
        sortLabel: "ترتيب حسب:",
        searchPlaceholder: "ابحث عن علامة تجارية...",
        signIn: "تسجيل الدخول",
        myAccount: "حسابي",
        profileMenu: "قائمة الملف الشخصي",
        backToCatalog: "→ العودة إلى الكتالوج",
        createAccount: "إنشاء حساب",
        authSubtitleSignup: "انضم إلى Go Find Me لحفظ العلامات المفضلة وكتابة التقييمات.",
        authSubtitleSignin: "مرحبًا بعودتك! سجل الدخول للوصول إلى ملفك الشخصي ومفضلاتك.",
        usernamePlaceholder: "اسم المستخدم",
        emailPlaceholder: "البريد الإلكتروني",
        passwordPlaceholder: "كلمة المرور",
        signUp: "إنشاء حساب",
        alreadyAccount: "لديك حساب بالفعل؟",
        needAccount: "تحتاج إلى حساب؟",
        totalReviews: "إجمالي التقييمات",
        verifiedReviews: "تقييمات موثقة",
        favoriteBrands: "العلامات المفضلة",
        noFavorites: "لا توجد علامات مفضلة بعد. اضغط على أيقونة القلب في أي بطاقة!",
        accountSettings: "إعدادات الحساب",
        countryLabel: "البلد",
        countryPlaceholder: "ابحث عن بلد...",
        saveChanges: "حفظ التغييرات",
        signOut: "تسجيل الخروج",
        verifiedBuyer: "✓ مشتري موثق",
        unverifiedReviewer: "غير موثق",
        writeReview: "اكتب تقييمًا",
        reviewPlaceholder: "شارك تجربتك مع هذه العلامة التجارية...",
        ratingLabel: "التقييم (0–10):",
        verifiedCheckbox: "شراء / حساب موثق",
        postReview: "نشر التقييم",
        visitSite: "زيارة الموقع الرسمي",
        addFav: "♡ مفضلة",
        inFav: "♥ في المفضلة",
        visits: "الزيارات",
        listed: "تاريخ الإضافة",
        globalRating: "التقييم العام",
        verifiedScore: "موثق",
        unverifiedScore: "غير موثق",
        noBrands: "لا توجد علامات تطابق بحثك.",
        allFilter: "الكل",
        verifiedFilter: "الموثقة فقط",
        sortRecent: "الأحدث",
        sortHelpful: "الأكثر فائدة",
        sortHighest: "الأعلى تقييمًا",
        sortLowest: "الأقل تقييمًا",
        profileUpdated: "تم تحديث الملف الشخصي!",
        avatarUpdated: "تم تحديث الصورة الرمزية!",
        reviewPosted: "تم نشر التقييم!",
        loginRequired: "يرجى تسجيل الدخول أولًا.",
        resendVerification: "↻ إعادة إرسال رسالة التحقق",
        verificationSent: "تم إرسال رسالة التحقق! تفقد بريدك الوارد والرسائل غير المرغوب فيها.",
        emailNotVerified: "يرجى تأكيد بريدك الإلكتروني قبل تسجيل الدخول.",
        signupVerifyNotice: "تم إنشاء الحساب! تفقد بريدك الإلكتروني واضغط على رابط التفعيل قبل تسجيل الدخول.",
        missingAuthFields: "يرجى إدخال البريد الإلكتروني وكلمة المرور.",
        shortPasswordError: "يجب أن تتكون كلمة المرور من 6 أحرف على الأقل.",
        catNames: {
            "All": "الكل",
            "Sports": "رياضة",
            "Fashion": "أزياء",
            "Games": "ألعاب",
            "Everyday Life": "الحياة اليومية",
            "Books": "كتب",
            "Technology": "تكنولوجيا",
            "Food": "الطعام"
        }
    },
    es: {
        dir: "ltr",
        categoriesTitle: "Categorías",
        sortLabel: "Ordenar por:",
        searchPlaceholder: "Buscar marcas...",
        signIn: "Iniciar sesión",
        myAccount: "Mi cuenta",
        profileMenu: "Menú de perfil",
        backToCatalog: "← Volver al catálogo",
        createAccount: "Crear una cuenta",
        authSubtitleSignup: "Únete a Go Find Me para guardar marcas favoritas y dejar reseñas.",
        authSubtitleSignin: "¡Bienvenido de nuevo! Inicia sesión para acceder a tu perfil y favoritos.",
        usernamePlaceholder: "Nombre de usuario",
        emailPlaceholder: "Correo electrónico",
        passwordPlaceholder: "Contraseña",
        signUp: "Registrarse",
        alreadyAccount: "¿Ya tienes una cuenta?",
        needAccount: "¿Necesitas una cuenta?",
        totalReviews: "Reseñas totales",
        verifiedReviews: "Reseñas verificadas",
        favoriteBrands: "Marcas favoritas",
        noFavorites: "Aún no tienes marcas favoritas.",
        accountSettings: "Configuración de cuenta",
        countryLabel: "País",
        countryPlaceholder: "Buscar país...",
        saveChanges: "Guardar cambios",
        signOut: "Cerrar sesión",
        verifiedBuyer: "✓ Comprador verificado",
        unverifiedReviewer: "No verificado",
        writeReview: "Escribir una reseña",
        reviewPlaceholder: "Comparte tu experiencia con esta marca...",
        ratingLabel: "Puntuación (0–10):",
        verifiedCheckbox: "Compra / cuenta verificada",
        postReview: "Publicar reseña",
        visitSite: "Visitar sitio oficial",
        addFav: "♡ Favorito",
        inFav: "♥ Favorito",
        visits: "Visitas",
        listed: "Añadida",
        globalRating: "Puntuación global",
        verifiedScore: "Verificado",
        unverifiedScore: "No verificado",
        noBrands: "Ninguna marca coincide con tu filtro.",
        allFilter: "Todas",
        verifiedFilter: "Solo verificadas",
        sortRecent: "Más recientes",
        sortHelpful: "Más útiles",
        sortHighest: "Mayor puntuación",
        sortLowest: "Menor puntuación",
        profileUpdated: "¡Perfil actualizado!",
        avatarUpdated: "¡Avatar actualizado!",
        reviewPosted: "¡Reseña publicada!",
        loginRequired: "Inicia sesión primero.",
        resendVerification: "↻ Reenviar correo de verificación",
        verificationSent: "¡Correo de verificación enviado! Revisa tu bandeja de entrada y spam.",
        emailNotVerified: "Verifica tu correo electrónico antes de iniciar sesión.",
        signupVerifyNotice: "¡Cuenta creada! Revisa tu correo y haz clic en el enlace de verificación.",
        missingAuthFields: "Completa el correo electrónico y la contraseña.",
        shortPasswordError: "La contraseña debe tener al menos 6 caracteres.",
        catNames: {
            "All": "Todas",
            "Sports": "Deportes",
            "Fashion": "Moda",
            "Games": "Juegos",
            "Everyday Life": "Vida cotidiana",
            "Books": "Libros",
            "Technology": "Tecnología",
            "Food": "Comida"
        }
    },
    de: {
        dir: "ltr",
        categoriesTitle: "Kategorien",
        sortLabel: "Sortieren nach:",
        searchPlaceholder: "Marken suchen...",
        signIn: "Anmelden",
        myAccount: "Mein Konto",
        profileMenu: "Profilmenü",
        backToCatalog: "← Zurück zum Katalog",
        createAccount: "Konto erstellen",
        authSubtitleSignup: "Tritt Go Find Me bei, um Lieblingsmarken zu speichern und Bewertungen zu schreiben.",
        authSubtitleSignin: "Willkommen zurück! Melde dich an, um Profil und Favoriten zu öffnen.",
        usernamePlaceholder: "Benutzername",
        emailPlaceholder: "E-Mail",
        passwordPlaceholder: "Passwort",
        signUp: "Registrieren",
        alreadyAccount: "Schon ein Konto?",
        needAccount: "Noch kein Konto?",
        totalReviews: "Bewertungen gesamt",
        verifiedReviews: "Verifizierte Bewertungen",
        favoriteBrands: "Lieblingsmarken",
        noFavorites: "Noch keine Lieblingsmarken gespeichert.",
        accountSettings: "Kontoeinstellungen",
        countryLabel: "Land",
        countryPlaceholder: "Land suchen...",
        saveChanges: "Änderungen speichern",
        signOut: "Abmelden",
        verifiedBuyer: "✓ Verifizierter Käufer",
        unverifiedReviewer: "Nicht verifiziert",
        writeReview: "Bewertung schreiben",
        reviewPlaceholder: "Teile deine Erfahrungen mit dieser Marke...",
        ratingLabel: "Bewertung (0–10):",
        verifiedCheckbox: "Verifizierter Kauf / Account",
        postReview: "Bewertung senden",
        visitSite: "Offizielle Website",
        addFav: "♡ Favorit",
        inFav: "♥ Favorit",
        visits: "Aufrufe",
        listed: "Gelisted",
        globalRating: "Gesamtbewertung",
        verifiedScore: "Verifiziert",
        unverifiedScore: "Nicht verifiziert",
        noBrands: "Keine Marken passen zu deinen Filtern.",
        allFilter: "Alle",
        verifiedFilter: "Nur verifizierte",
        sortRecent: "Neueste",
        sortHelpful: "Hilfreichste",
        sortHighest: "Beste Bewertung",
        sortLowest: "Schlechteste Bewertung",
        profileUpdated: "Profil aktualisiert!",
        avatarUpdated: "Avatar aktualisiert!",
        reviewPosted: "Bewertung veröffentlicht!",
        loginRequired: "Bitte zuerst anmelden.",
        resendVerification: "↻ Bestätigungs-E-Mail erneut senden",
        verificationSent: "Bestätigungs-E-Mail gesendet! Prüfe Posteingang und Spam.",
        emailNotVerified: "Bitte bestätige deine E-Mail-Adresse vor der Anmeldung.",
        signupVerifyNotice: "Konto erstellt! Bitte bestätige den Link in deiner E-Mail vor der Anmeldung.",
        missingAuthFields: "Bitte E-Mail und Passwort ausfüllen.",
        shortPasswordError: "Das Passwort muss mindestens 6 Zeichen lang sein.",
        catNames: {
            "All": "Alle",
            "Sports": "Sport",
            "Fashion": "Mode",
            "Games": "Spiele",
            "Everyday Life": "Alltag",
            "Books": "Bücher",
            "Technology": "Technologie",
            "Food": "Essen"
        }
    },
    it: {
        dir: "ltr",
        categoriesTitle: "Categorie",
        sortLabel: "Ordina per:",
        searchPlaceholder: "Cerca brand...",
        signIn: "Accedi",
        myAccount: "Il mio account",
        profileMenu: "Menu profilo",
        backToCatalog: "← Torna al catalogo",
        createAccount: "Crea un account",
        authSubtitleSignup: "Unisciti a Go Find Me per salvare i brand preferiti e lasciare recensioni.",
        authSubtitleSignin: "Bentornato! Accedi per visualizzare profilo e preferiti.",
        usernamePlaceholder: "Nome utente",
        emailPlaceholder: "Email",
        passwordPlaceholder: "Password",
        signUp: "Registrati",
        alreadyAccount: "Hai già un account?",
        needAccount: "Ti serve un account?",
        totalReviews: "Recensioni totali",
        verifiedReviews: "Recensioni verificate",
        favoriteBrands: "Brand preferiti",
        noFavorites: "Nessun brand preferito al momento.",
        accountSettings: "Impostazioni account",
        countryLabel: "Paese",
        countryPlaceholder: "Cerca paese...",
        saveChanges: "Salva modifiche",
        signOut: "Esci",
        verifiedBuyer: "✓ Acquirente verificato",
        unverifiedReviewer: "Non verificato",
        writeReview: "Scrivi una recensione",
        reviewPlaceholder: "Condividi la tua esperienza con questo brand...",
        ratingLabel: "Voto (0–10):",
        verifiedCheckbox: "Acquisto / account verificato",
        postReview: "Pubblica recensione",
        visitSite: "Visita sito ufficiale",
        addFav: "♡ Preferito",
        inFav: "♥ Preferito",
        visits: "Visite",
        listed: "Aggiunto",
        globalRating: "Voto globale",
        verifiedScore: "Verificato",
        unverifiedScore: "Non verificato",
        noBrands: "Nessun brand corrisponde ai filtri.",
        allFilter: "Tutti",
        verifiedFilter: "Solo verificati",
        sortRecent: "Più recenti",
        sortHelpful: "Più utili",
        sortHighest: "Voto più alto",
        sortLowest: "Voto più basso",
        profileUpdated: "Profilo aggiornato!",
        avatarUpdated: "Avatar aggiornato!",
        reviewPosted: "Recensione pubblicata!",
        loginRequired: "Accedi prima di continuare.",
        resendVerification: "↻ Invia di nuovo l'email di verifica",
        verificationSent: "Email di verifica inviata! Controlla posta in arrivo e spam.",
        emailNotVerified: "Verifica la tua email prima di accedere.",
        signupVerifyNotice: "Account creato! Controlla l'email e clicca sul link di verifica.",
        missingAuthFields: "Inserisci email e password.",
        shortPasswordError: "La password deve contenere almeno 6 caratteri.",
        catNames: {
            "All": "Tutti",
            "Sports": "Sport",
            "Fashion": "Moda",
            "Games": "Giochi",
            "Everyday Life": "Vita quotidiana",
            "Books": "Libri",
            "Technology": "Tecnologia",
            "Food": "Cibo"
        }
    },
    pt: {
        dir: "ltr",
        categoriesTitle: "Categorias",
        sortLabel: "Ordenar por:",
        searchPlaceholder: "Pesquisar marcas...",
        signIn: "Entrar",
        myAccount: "Minha conta",
        profileMenu: "Menu de perfil",
        backToCatalog: "← Voltar ao catálogo",
        createAccount: "Criar uma conta",
        authSubtitleSignup: "Entre no Go Find Me para salvar marcas favoritas e deixar avaliações.",
        authSubtitleSignin: "Bem-vindo de volta! Entre para acessar seu perfil e favoritos.",
        usernamePlaceholder: "Nome de usuário",
        emailPlaceholder: "E-mail",
        passwordPlaceholder: "Senha",
        signUp: "Cadastrar",
        alreadyAccount: "Já tem uma conta?",
        needAccount: "Precisa de uma conta?",
        totalReviews: "Avaliações totais",
        verifiedReviews: "Avaliações verificadas",
        favoriteBrands: "Marcas favoritas",
        noFavorites: "Nenhuma marca favorita ainda.",
        accountSettings: "Configurações da conta",
        countryLabel: "País",
        countryPlaceholder: "Buscar país...",
        saveChanges: "Salvar alterações",
        signOut: "Sair",
        verifiedBuyer: "✓ Comprador verificado",
        unverifiedReviewer: "Não verificado",
        writeReview: "Escrever avaliação",
        reviewPlaceholder: "Compartilhe sua experiência com esta marca...",
        ratingLabel: "Nota (0–10):",
        verifiedCheckbox: "Compra / conta verificada",
        postReview: "Publicar avaliação",
        visitSite: "Visitar site oficial",
        addFav: "♡ Favorito",
        inFav: "♥ Favorito",
        visits: "Visitas",
        listed: "Adicionado",
        globalRating: "Nota global",
        verifiedScore: "Verificado",
        unverifiedScore: "Não verificado",
        noBrands: "Nenhuma marca corresponde ao filtro.",
        allFilter: "Todas",
        verifiedFilter: "Apenas verificadas",
        sortRecent: "Mais recentes",
        sortHelpful: "Mais úteis",
        sortHighest: "Maior nota",
        sortLowest: "Menor nota",
        profileUpdated: "Perfil atualizado!",
        avatarUpdated: "Avatar atualizado!",
        reviewPosted: "Avaliação publicada!",
        loginRequired: "Faça login primeiro.",
        resendVerification: "↻ Reenviar e-mail de verificação",
        verificationSent: "E-mail de verificação enviado! Verifique sua caixa de entrada e spam.",
        emailNotVerified: "Verifique seu e-mail antes de entrar.",
        signupVerifyNotice: "Conta criada! Verifique seu e-mail e clique no link de confirmação.",
        missingAuthFields: "Preencha o e-mail e a senha.",
        shortPasswordError: "A senha deve ter pelo menos 6 caracteres.",
        catNames: {
            "All": "Todas",
            "Sports": "Esportes",
            "Fashion": "Moda",
            "Games": "Jogos",
            "Everyday Life": "Dia a dia",
            "Books": "Livros",
            "Technology": "Tecnologia",
            "Food": "Alimentação"
        }
    }
};

const BRAND_TRANSLATIONS = {
    fr: {
        "Nike": "Chaussures et vêtements de sport conçus pour la course et l'entraînement.",
        "Adidas": "Équipements de sport, chaussures et vêtements de performance mondiaux.",
        "Zara": "Mode tendance rapide, vêtements et accessoires pour homme, femme et enfant.",
        "Nintendo": "Jeux vidéo emblématiques, consoles et franchises de divertissement.",
        "IKEA": "Meubles prêts à monter, décoration et solutions pour la maison.",
        "Penguin Books": "Éditions de littérature classique, fiction contemporaine et essais.",
        "Apple": "Matériel informatique, smartphones, logiciels et services d'écosystème.",
        "Patagonia": "Vêtements d'extérieur axés sur la durabilité et la protection de l'environnement.",
        "Steam": "Plateforme numérique de distribution, de jeu et de communauté PC.",
        "Sony": "Électronique grand public, audio, caméras et divertissement PlayStation."
    },
    ar: {
        "Nike": "أحذية وملابس رياضية مصممة للجري والتدريب.",
        "Adidas": "معدات رياضية وأحذية وملابس أداء عالمية.",
        "Zara": "أزياء عصرية سريعة وملابس وإكسسوارات للجميع.",
        "Nintendo": "ألعاب فيديو شهيرة وأجهزة ألعاب وترفيه.",
        "IKEA": "أثاث جاهز للتركيب وديكور وحلول منزلية.",
        "Penguin Books": "نشر الأدب الكلاسيكي والروايات والكتب المعرفية.",
        "Apple": "أجهزة حاسوب وهواتف ذكية وبرمجيات وخدمات متكاملة.",
        "Patagonia": "ملابس خارجية تركز على الاستدامة وحماية البيئة.",
        "Steam": "منصة رقمية لتوزيع الألعاب والمجتمع على الحاسوب.",
        "Sony": "إلكترونيات استهلاكية وصوتيات وكاميرات وترفيه بلايستيشن."
    },
    es: {
        "Nike": "Calzado y ropa deportiva diseñados para correr y entrenar.",
        "Adidas": "Equipación deportiva, zapatillas y ropa de rendimiento global.",
        "Zara": "Moda rápida actual, ropa y accesorios para todos.",
        "Nintendo": "Videojuegos icónicos, consolas y franquicias de entretenimiento.",
        "IKEA": "Muebles modulares, decoración y soluciones para el hogar.",
        "Penguin Books": "Editorial de clásicos literarios, ficción y no ficción.",
        "Apple": "Hardware informático, smartphones, software y servicios.",
        "Patagonia": "Ropa de exterior centrada en la sostenibilidad y el medio ambiente.",
        "Steam": "Plataforma digital de distribución y comunidad de juegos para PC.",
        "Sony": "Electrónica de consumo, audio, cámaras y entretenimiento."
    },
    de: {
        "Nike": "Sportschuhe und Sportbekleidung für Laufen und Training.",
        "Adidas": "Globale Sportausrüstung, Schuhe und Performance-Bekleidung.",
        "Zara": "Aktuelle Fast Fashion, Kleidung und Accessoires.",
        "Nintendo": "Bekannte Videospiele, Konsolen und Entertainment-Marken.",
        "IKEA": "Möbel, Wohnaccessoires und Einrichtungslösungen.",
        "Penguin Books": "Klassiker, Belletristik und Sachbücher im Verlag.",
        "Apple": "Computer-Hardware, Smartphones, Software und Dienste.",
        "Patagonia": "Outdoor-Bekleidung mit Fokus auf Nachhaltigkeit und Umweltschutz.",
        "Steam": "Digitale Spieleplattform und Community für den PC.",
        "Sony": "Unterhaltungselektronik, Audio, Kameras und PlayStation."
    },
    it: {
        "Nike": "Calzature e abbigliamento sportivo per corsa e allenamento.",
        "Adidas": "Articoli sportivi, scarpe e abbigliamento tecnico globale.",
        "Zara": "Moda veloce, abbigliamento e accessori per tutti.",
        "Nintendo": "Videogiochi iconici, console e intrattenimento.",
        "IKEA": "Mobili, arredo e soluzioni per la casa.",
        "Penguin Books": "Classici della letteratura, narrativa e saggistica.",
        "Apple": "Hardware, smartphone, software e servizi dell'ecosistema.",
        "Patagonia": "Abbigliamento outdoor attento a sostenibilità e ambiente.",
        "Steam": "Piattaforma digitale e community per giochi PC.",
        "Sony": "Elettronica di consumo, audio, fotocamere e intrattenimento."
    },
    pt: {
        "Nike": "Calçados e roupas esportivas voltados para corrida e treino.",
        "Adidas": "Artigos esportivos, tênis e roupas de performance.",
        "Zara": "Moda rápida, roupas e acessórios para todos.",
        "Nintendo": "Jogos icônicos, consoles e franquias de entretenimento.",
        "IKEA": "Móveis, decoração e soluções para casa.",
        "Penguin Books": "Clássicos literários, ficção e não ficção.",
        "Apple": "Hardware, smartphones, software e serviços integrados.",
        "Patagonia": "Roupas outdoor focadas em sustentabilidade e meio ambiente.",
        "Steam": "Plataforma digital e comunidade de jogos para PC.",
        "Sony": "Eletrônicos de consumo, áudio, câmeras e entretenimento."
    }
};

let currentUser = null;
let currentProfile = null;
let isSignupMode = true;
let activeCategory = "All";
let activeSubcategory = "All";

const BRAND_SUBCATEGORIES = { "Netflix": "Streaming", "Disney+": "Streaming", "HBO": "Streaming", "Prime Video": "Streaming", "Crunchyroll": "Streaming", "A24": "Studios", "Pixar": "Studios", "Studio Ghibli": "Studios", "Warner Bros.": "Studios", "Universal Pictures": "Studios", "Breaking Bad": "Series", "Attack on Titan": "Series", "Inception": "Movies", "Interstellar": "Movies", "Spirited Away": "Movies", "Apple TV+": "Streaming", "Hulu": "Streaming", "Paramount+": "Streaming", "Peacock": "Streaming", "Mubi": "Streaming", "Shudder": "Streaming", "Tubi": "Streaming", "Pluto TV": "Streaming", "Rakuten TV": "Streaming", "Canal+": "Streaming", "Arte": "Streaming", "BBC iPlayer": "Streaming", "BritBox": "Streaming", "Criterion Channel": "Streaming", "Shahid": "Streaming", "Sony Pictures": "Studios", "Columbia Pictures": "Studios", "Paramount Pictures": "Studios", "20th Century Studios": "Studios", "Walt Disney Animation Studios": "Studios", "DreamWorks Animation": "Studios", "Illumination": "Studios", "Lionsgate": "Studios", "Metro-Goldwyn-Mayer": "Studios", "New Line Cinema": "Studios", "Lucasfilm": "Studios", "Marvel Studios": "Studios", "DC Studios": "Studios", "Searchlight Pictures": "Studios", "Focus Features": "Studios", "Neon": "Studios", "Blumhouse Productions": "Studios", "Toei Animation": "Studios", "MAPPA": "Studios", "Ufotable": "Studios", "Game of Thrones": "Series", "Better Call Saul": "Series", "The Sopranos": "Series", "The Wire": "Series", "Stranger Things": "Series", "The Last of Us": "Series", "Chernobyl": "Series", "Dark": "Series", "True Detective": "Series", "Fargo": "Series", "Succession": "Series", "The Boys": "Series", "Severance": "Series", "The Office": "Series", "Friends": "Series", "Sherlock": "Series", "Peaky Blinders": "Series", "Black Mirror": "Series", "The Crown": "Series", "House of the Dragon": "Series", "One Piece": "Series", "Death Note": "Series", "Fullmetal Alchemist: Brotherhood": "Series", "Naruto Shippuden": "Series", "Demon Slayer": "Series", "Jujutsu Kaisen": "Series", "Vinland Saga": "Series", "Arcane": "Series", "Squid Game": "Series", "Money Heist": "Series", "The Godfather": "Movies", "The Shawshank Redemption": "Movies", "The Dark Knight": "Movies", "Pulp Fiction": "Movies", "Fight Club": "Movies", "Forrest Gump": "Movies", "The Matrix": "Movies", "Goodfellas": "Movies", "Se7en": "Movies", "The Silence of the Lambs": "Movies", "Saving Private Ryan": "Movies", "Gladiator": "Movies", "Schindler's List": "Movies", "The Lord of the Rings: The Fellowship of the Ring": "Movies", "The Lord of the Rings: The Return of the King": "Movies", "Star Wars: Episode V - The Empire Strikes Back": "Movies", "Dune: Part Two": "Movies", "Oppenheimer": "Movies", "The Prestige": "Movies", "Memento": "Movies", "Whiplash": "Movies", "Parasite": "Movies", "Oldboy": "Movies", "City of God": "Movies", "Amélie": "Movies", "Intouchables": "Movies", "Your Name": "Movies", "Princess Mononoke": "Movies", "Akira": "Movies", "Spider-Man: Into the Spider-Verse": "Movies", "Spider-Man: Across the Spider-Verse": "Movies", "Blade Runner 2049": "Movies", "Mad Max: Fury Road": "Movies", "The Departed": "Movies", "Django Unchained": "Movies",
    "McDonald's": "Restaurant", "KFC": "Restaurant", "Fanta": "Beverages", "Sprite": "Beverages", "Orangina": "Beverages", "Undertale": "Indie Games", "Hollow Knight: Silksong": "Indie Games", "Terraria": "Indie Games", "Celeste": "Indie Games", "Deltarune": "Indie Games", "Subway Surfers": "Mobile Games",
    "Burger King": "Restaurant",
    "Wendy's": "Restaurant",
    "Dave's Hot Chicken": "Restaurant",
    "Taco Bell": "Restaurant",
    "Pepsi": "Beverages",
    "Coca-Cola": "Beverages",
    "Nespresso": "Beverages",
    "Haribo": "Snacks & Sweets",
    "Nutella": "Snacks & Sweets",
    "Ferrero": "Snacks & Sweets",
    "McCain": "Frozen & Groceries",
    "Nestlé": "Frozen & Groceries",
    "Nintendo": "Companies",
    "PlayStation": "Companies",
    "Take-Two Interactive": "Companies",
    "Analogue": "Companies",
    "Playdate": "Companies",
    "Rockstar Games": "Devs",
    "Team Cherry": "Devs",
    "Valve": "Devs",
    "Supercell": "Devs",
    "Hollow Knight": "Indie Games",
    "Hades": "Indie Games",
    "Subnautica": "2A Games",
    "Minecraft": "2A Games",
    "Grand Theft Auto V": "AAA Games",
    "Red Dead Redemption 2": "AAA Games",
    "The Last of Us Part II": "AAA Games",
    "Portal 2": "AAA Games",
    "Half-Life": "AAA Games",
    "Clash of Clans": "Mobile Games",
    "Brawl Stars": "Mobile Games", "Xbox": "Companies", "Ubisoft": "Companies", "Electronic Arts": "Companies", "Capcom": "Companies", "Square Enix": "Companies", "FromSoftware": "Devs", "CD Projekt Red": "Devs", "Elden Ring": "AAA Games", "Baldur's Gate 3": "AAA Games", "Cyberpunk 2077": "AAA Games", "Stardew Valley": "Indie Games", "Cuphead": "Indie Games", "Dead Cells": "Indie Games", "Genshin Impact": "Mobile Games", "Roblox": "Mobile Games", "Starbucks": "Restaurant", "Subway": "Restaurant", "Domino's": "Restaurant", "Pizza Hut": "Restaurant", "Popeyes": "Restaurant", "Chipotle": "Restaurant", "Five Guys": "Restaurant", "Red Bull": "Beverages", "Monster Energy": "Beverages", "Schweppes": "Beverages", "Lipton": "Beverages", "Oreo": "Snacks & Sweets", "Pringles": "Snacks & Sweets", "Lindt": "Snacks & Sweets"
};
let currentSort = "verified-desc";
let userCoords = null;
let geoError = null;

let nearbyLocations = {};
let isLocating = false; let osmError = null; const OSM_SEARCH_RADIUS_KM = 130; const nominatimChecked = new Set(); let nominatimLoading = false; function normalizeOsmText(str) { return String(str || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); }

const PHYSICAL_BRAND_MATCHERS = {
    "McDonald's": { pattern: /mcdonald/i, type: "restaurant" },
    "Burger King": { pattern: /burger\s*king/i, type: "restaurant" },
    "Wendy's": { pattern: /wendy/i, type: "restaurant" },
    "Dave's Hot Chicken": { pattern: /dave'?s\s*hot\s*chicken/i, type: "restaurant" },
    "Taco Bell": { pattern: /taco\s*bell/i, type: "restaurant" },
    "KFC": { pattern: /\bkfc\b|kentucky fried chicken/i, type: "restaurant" },
    "H&M Group": { pattern: /^(h\s*&\s*m|hm)\b/i, type: "store" },
    "Marjane": { pattern: /marjane/i, type: "store" },
    "IKEA": { pattern: /\bikea\b/i, type: "store" },
    "Nespresso": { pattern: /nespresso/i, type: "store" },
    "Nike": { pattern: /\bnike\b/i, type: "store" },
    "Adidas": { pattern: /adidas/i, type: "store" },
    "Arc'teryx": { pattern: /arc'?teryx/i, type: "store" },
    "Patagonia": { pattern: /patagonia/i, type: "store" },
    "Salomon": { pattern: /salomon/i, type: "store" },
    "New Balance": { pattern: /new\s*balance/i, type: "store" },
    "A.P.C.": { pattern: /\ba\.?p\.?c\.?\b/i, type: "store" },
    "COS": { pattern: /^cos\b/i, type: "store" },
    "Acne Studios": { pattern: /acne\s*studios/i, type: "store" },
    "Uniqlo": { pattern: /uniqlo/i, type: "store" },
    "Carhartt WIP": { pattern: /carhartt/i, type: "store" },
    "Studio Nicholson": { pattern: /studio\s*nicholson/i, type: "store" },
    "Muji": { pattern: /\bmuji\b/i, type: "store" },
    "Aesop": { pattern: /\baesop\b|aēsop/i, type: "store" },
    "Diptyque": { pattern: /diptyque/i, type: "store" },
    "Hay": { pattern: /^hay\b/i, type: "store" },
    "Snow Peak": { pattern: /snow\s*peak/i, type: "store" }, "Starbucks": { pattern: /starbucks/i, type: "restaurant" }, "Subway": { pattern: /\bsubway\b/i, type: "restaurant" }, "Domino's": { pattern: /domino'?s/i, type: "restaurant" }, "Pizza Hut": { pattern: /pizza\s*hut/i, type: "restaurant" }, "Popeyes": { pattern: /popeyes/i, type: "restaurant" }, "Chipotle": { pattern: /chipotle/i, type: "restaurant" }, "Five Guys": { pattern: /five\s*guys/i, type: "restaurant" }, "Puma": { pattern: /\bpuma\b/i, type: "store" }, "Decathlon": { pattern: /decathlon|d[eé]cathlon/i, type: "store" }, "Zara": { pattern: /\bzara\b(?!\s*home)/i, type: "store" }, "Zara Home": { pattern: /zara\s*home/i, type: "store" }, "Mango": { pattern: /\bmango\b/i, type: "store" }, "Bershka": { pattern: /bershka/i, type: "store" }, "Pull&Bear": { pattern: /pull\s*(&|and)?\s*bear/i, type: "store" }, "Stradivarius": { pattern: /stradivarius/i, type: "store" }, "Massimo Dutti": { pattern: /massimo\s*dutti/i, type: "store" }, "Levi's": { pattern: /levi'?s/i, type: "store" }, "Lacoste": { pattern: /lacoste/i, type: "store" }, "Sephora": { pattern: /sephora/i, type: "store" }, "Carrefour": { pattern: /carrefour/i, type: "store" }, "Apple": { pattern: /\bapple\b/i, type: "store" }, "Samsung": { pattern: /samsung/i, type: "store" }
};

function haversineKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const toRad = d => (d * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

async function fetchNearbyBrandsFromOSM(lat, lng) { osmError = null; nominatimChecked.clear();
    const patternStr = "McDonald|Burger King|KFC|Wendy|Taco Bell|Dave's Hot Chicken|Marjane|IKEA|H\\s*&\\s*M|^COS$|Uniqlo|Nike|Adidas|New Balance|Salomon|Patagonia|Arc'teryx|Nespresso|Muji|Aesop|Diptyque|Carhartt|A\\.?P\\.?C\\.?|Acne Studios|Snow Peak|Studio Nicholson|^HAY$|Starbucks|Subway|Domino'?s|Pizza Hut|Popeyes|Chipotle|Five Guys|Puma|d[eé]cathlon|Zara|Mango|Bershka|Pull\s*(&|and)?\s*Bear|Stradivarius|Massimo Dutti|Levi'?s|Lacoste|Sephora|Carrefour|Apple|Samsung"; const query = `[out:json][timeout:25];(nwr["name"~"${patternStr}",i](around:130000,${lat},${lng});nwr["brand"~"H\\\\s*&\\\\s*M|McDonald|Burger King|KFC|Marjane|IKEA|Nike|Adidas|Uniqlo|Nespresso|COS|Starbucks|Subway|Domino'?s|Pizza Hut|Popeyes|Chipotle|Five Guys|Puma|d[eé]cathlon|Zara|Mango|Bershka|Pull\\s*(&|and)?\\s*Bear|Stradivarius|Massimo Dutti|Levi'?s|Lacoste|Sephora|Carrefour|Apple|Samsung",i](around:130000,${lat},${lng}););out center tags;`;
    try {
        const endpoints = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"]; let data = null; let lastErr = null; for (const endpoint of endpoints) { try { const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: "data=" + encodeURIComponent(query)
        });
        if (!res.ok) throw new Error(`Overpass API error: ${res.status}`);
        data = await res.json(); break; } catch (e) { lastErr = e; } } if (!data) throw lastErr || new Error("Overpass API failed");
        const elements = Array.isArray(data.elements) ? data.elements : [];
        const updated = {};
        for (const el of elements) {
            const elLat = el.lat ?? el.center?.lat;
            const elLon = el.lon ?? el.center?.lon;
            if (elLat == null || elLon == null) continue;
            const candidates = [el.tags?.name, el.tags?.brand].filter(Boolean);
            
            for (const [brandName, matcher] of Object.entries(PHYSICAL_BRAND_MATCHERS)) {
                if (candidates.some(c => { const t = c.trim(); return matcher.pattern.test(t) || matcher.pattern.test(normalizeOsmText(t)); })) {
                    const distanceKm = haversineKm(lat, lng, elLat, elLon);
                    if (!updated[brandName] || distanceKm < updated[brandName].distanceKm) {
                        const addrParts = [
                            el.tags?.["addr:street"],
                            el.tags?.["addr:city"] || el.tags?.["addr:town"] || el.tags?.["addr:suburb"]
                        ].filter(Boolean);
                        updated[brandName] = {
                            distanceKm,
                            address: addrParts.join(", "),
                            lat: elLat,
                            lng: elLon,
                            source: "osm"
                        };
                    }
                }
            }
        }
        nearbyLocations = updated;
    } catch (err) {
        console.error("OSM Overpass fetch error:", err); const em = String(err?.message || ""); osmError = /429|rate|too many/i.test(em) ? "rate-limit" : /timeout|504|abort/i.test(em) ? "timeout" : "network";
    } finally {
        isLocating = false;
        renderCatalog();
        if (activeDetailBrandId != null) renderBrandDetail(activeDetailBrandId);
    }
}

async function fetchBrandLocationFromNominatim(brandName, lat, lng) { const key = `${brandName}|${lat.toFixed(2)}|${lng.toFixed(2)}`; if (nominatimChecked.has(key) || nominatimLoading) return; nominatimChecked.add(key); nominatimLoading = true; try { const dLat = OSM_SEARCH_RADIUS_KM / 111; const dLng = OSM_SEARCH_RADIUS_KM / (111 * Math.max(0.2, Math.cos(lat * Math.PI / 180))); const west = (lng - dLng).toFixed(4), east = (lng + dLng).toFixed(4), north = (lat + dLat).toFixed(4), south = (lat - dLat).toFixed(4); const q = brandName === "H&M Group" ? "H&M" : brandName; const url = `https://nominatim.openstreetmap.org/search?format=json&addressdetails=1&q=${encodeURIComponent(q)}&viewbox=${west},${north},${east},${south}&bounded=1&limit=10`; const res = await fetch(url, { headers: { "Accept-Language": "en,fr" } }); if (!res.ok) throw new Error(`Nominatim error: ${res.status}`); const rows = await res.json(); const matcher = PHYSICAL_BRAND_MATCHERS[brandName]; const matches = (Array.isArray(rows) ? rows : []).map(r => { const rLat = parseFloat(r.lat), rLon = parseFloat(r.lon); if (!Number.isFinite(rLat) || !Number.isFinite(rLon)) return null; const dist = haversineKm(lat, lng, rLat, rLon); const label = [r.name, r.display_name].filter(Boolean).join(" "); if (matcher && !matcher.pattern.test(label) && !matcher.pattern.test(normalizeOsmText(label))) return null; if (dist > OSM_SEARCH_RADIUS_KM) return null; const addr = r.address ? [r.address.road, r.address.city || r.address.town || r.address.village || r.address.suburb].filter(Boolean).join(", ") : (r.display_name || "").split(",").slice(0, 2).join(", ").trim(); return { distanceKm: dist, address: addr, lat: rLat, lng: rLon, source: "nominatim" }; }).filter(Boolean).sort((a, b) => a.distanceKm - b.distanceKm); if (matches.length && (!nearbyLocations[brandName] || matches[0].distanceKm < nearbyLocations[brandName].distanceKm)) { nearbyLocations[brandName] = matches[0]; renderCatalog(); } } catch (e) { console.error("Nominatim fallback error:", e); } finally { nominatimLoading = false; if (activeDetailBrandId != null) renderBrandDetail(activeDetailBrandId); } } function requestUserLocation() {
    if (!navigator.geolocation) {
        geoError = "Geolocation is not supported by your browser.";
        showToast(geoError);
        return;
    }
    isLocating = true;
    showToast("Detecting your location...");
    renderCatalog();
    if (activeDetailBrandId != null) renderBrandDetail(activeDetailBrandId);
    navigator.geolocation.getCurrentPosition(
        async pos => {
            userCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude };
            geoError = null;
            await fetchNearbyBrandsFromOSM(userCoords.lat, userCoords.lng);
        },
        err => {
            isLocating = false;
            geoError = err.message || "Location access denied.";
            if (err.code === 1) {
                showToast("Location blocked — allow location in your browser's address bar");
            } else {
                showToast("Location access denied or unavailable.");
            }
            renderCatalog();
            if (activeDetailBrandId != null) renderBrandDetail(activeDetailBrandId);
        },
        { enableHighAccuracy: false, timeout: 8000, maximumAge: 300000 }
    );
}

function getGoogleMapsSearchUrl(brandName) {
    const searchName = brandName === "H&M Group" ? "H&M" : brandName;
    return userCoords
        ? `https://www.google.com/maps/search/${encodeURIComponent(searchName)}/@${userCoords.lat},${userCoords.lng},13z`
        : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchName)}`;
}
let searchQuery = "";
let currentLang = "en";
let activeDetailBrandId = null;
let activeReviewFilter = "all";
let activeReviewSort = "recent";
let pendingUnverifiedEmail = "";

// brands initialized with DEFAULT_BRANDS below
let reviews = [];
let userVotes = {};

const DEFAULT_BRANDS = [
    { id: 1, name: "Nike", logo: "NK", category: "Sports", description: "Athletic footwear and performance apparel built for running and training.", url: "https://www.nike.com", banner: "images/nike-gfm.png", visits: 0, listed_date: "2023-04", tier: "premium", longDescription: "Founded in 1964, Nike designs and engineers innovative athletic footwear, apparel, and sports equipment trusted by runners, basketball players, and everyday athletes worldwide.", popularProduct: { name: "Air Jordan 1", image: "https://upload.wikimedia.org/wikipedia/commons/2/2a/Nike_Air_Jordan_I.jpg", description: "The legendary 1985 basketball sneaker that sparked modern sneaker culture." } },
    { id: 2, name: "Adidas", logo: "AD", category: "Sports", description: "Global sportswear, footwear, and performance athletic gear.", url: "https://www.adidas.com", banner: "images/adidas-gfm.png", visits: 0, listed_date: "2023-05", tier: "premium", longDescription: "Born in Germany in 1949, Adidas blends sport performance with street culture through iconic silhouettes, technical running shoes, and sustainable athletic apparel.", popularProduct: { name: "Adidas Samba OG", image: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Adidas_Samba_OG.jpg", description: "Classic indoor soccer trainer celebrated for its suede T-toe and gum sole." } },
    { id: 3, name: "A.P.C.", logo: "AP", category: "Fashion", description: "Fast-moving contemporary apparel, footwear, and accessories.", url: "https://www.apc.fr", banner: "images/apc-gfm.png", visits: 0, listed_date: "2024-01", tier: "classic" },
    { id: 4, name: "Nintendo", logo: "NT", category: "Games", description: "Iconic video games, consoles, and family-friendly entertainment.", url: "https://www.nintendo.com", banner: "images/nintendo-gfm.png", visits: 0, listed_date: "2023-02", tier: "premium", longDescription: "A pioneer in interactive entertainment since 1889, Nintendo creates beloved consoles and timeless franchises like Mario, Zelda, and Pokémon for players of all ages.", popularProduct: { name: "Nintendo Switch OLED", image: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Nintendo_Switch_OLED.jpg", description: "Hybrid gaming console featuring a vibrant 7-inch OLED screen for TV and handheld play." } },
    { id: 5, name: "Muji", logo: "MJ", category: "Everyday Life", description: "Minimalist household goods, apparel, and functional design solutions.", url: "https://www.muji.com", banner: "images/muji-gfm.png", visits: 0, listed_date: "2023-06", tier: "classic" },
    { id: 6, name: "Penguin Books", logo: "PB", category: "Books", description: "Publishing house known for classic literature, fiction, and non-fiction.", url: "https://www.penguin.com", banner: "images/penguin-books-gfm.png", visits: 0, listed_date: "2024-03", tier: "pro" },
    { id: 7, name: "COS", logo: "CS", category: "Fashion", description: "Modern, functional, and considered design for wardrobe essentials.", url: "https://www.cos.com", banner: "images/cos-gfm.png", visits: 0, listed_date: "2023-01", tier: "pro" },
    { id: 8, name: "Arc'teryx", logo: "AX", category: "Sports", description: "High-performance outerwear, climbing gear, and technical apparel.", url: "https://www.arcteryx.com", banner: "images/arc-teryx-gfm.png", visits: 0, listed_date: "2024-09", tier: "pro" },
    { id: 9, name: "Framework", logo: "FW", category: "Technology", description: "Upgradeable, repairable modular laptops and computer hardware.", url: "https://frame.work", banner: "images/framework-gfm.png", visits: 0, listed_date: "2023-08", tier: "classic" },
    { id: 10, name: "Aesop", logo: "AS", category: "Everyday Life", description: "Formulations for skin, hair, body, and fragrance of the highest quality.", url: "https://www.aesop.com", banner: "images/aesop-gfm.png", visits: 0, listed_date: "2024-05", tier: "classic" },
    { id: 11, name: "Patagonia", logo: "PT", category: "Sports", description: "Outdoor clothing and gear built with a focus on environmental sustainability.", url: "https://www.patagonia.com", banner: "", visits: 0, listed_date: "2024-06", tier: "classic" },
    { id: 12, name: "Salomon", logo: "SL", category: "Sports", description: "Mountain sports equipment, trail running shoes, and technical winter gear.", url: "https://www.salomon.com", banner: "", visits: 0, listed_date: "2024-07", tier: "pro" },
    { id: 13, name: "New Balance", logo: "NB", category: "Sports", description: "Performance running footwear, athletic apparel, and heritage sneakers.", url: "https://www.newbalance.com", banner: "", visits: 0, listed_date: "2024-08", tier: "pro" },
    { id: 14, name: "Acne Studios", logo: "AC", category: "Fashion", description: "Stockholm-based luxury fashion house known for minimalist tailoring and denim.", url: "https://www.acnestudios.com", banner: "", visits: 0, listed_date: "2024-09", tier: "pro" },
    { id: 15, name: "Uniqlo", logo: "UQ", category: "Fashion", description: "Functional, everyday LifeWear apparel engineered for comfort and simplicity.", url: "https://www.uniqlo.com", banner: "", visits: 0, listed_date: "2024-10", tier: "premium", longDescription: "Japanese global apparel retailer founded in 1949, renowned for minimalist LifeWear essentials, HEATTECH thermal layers, and everyday staples.", popularProduct: { name: "Uniqlo U Crew Neck T-Shirt", image: "https://upload.wikimedia.org/wikipedia/commons/6/6e/HK_TST_%E5%B0%96%E6%B2%99%E5%92%80_Tsim_Sha_Tsui_%E5%BD%8C%E6%95%A6%E9%81%93_132_Nathan_Road_%E7%BE%8E%E9%BA%97%E8%8F%AF%E5%95%86%E5%A0%B4_MiraPlace_shop_Uniqlo_Clothing_April_2022_Px3_03.jpg", description: "Signature heavyweight 100% cotton crew neck t-shirt from Uniqlo's LifeWear collection." } },
    { id: 16, name: "Carhartt WIP", logo: "CW", category: "Fashion", description: "Contemporary workwear-inspired streetwear, durable jackets, and accessories.", url: "https://www.carhartt-wip.com", banner: "", visits: 0, listed_date: "2024-11", tier: "classic" },
    { id: 17, name: "Studio Nicholson", logo: "SN", category: "Fashion", description: "Architectural modular wardrobe essentials crafted from refined fabrics.", url: "https://www.studionicholson.com", banner: "", visits: 0, listed_date: "2024-12", tier: "classic" },
    { id: 18, name: "PlayStation", logo: "PS", category: "Games", description: "Home consoles, exclusive narrative titles, and immersive gaming experiences.", url: "https://www.playstation.com", banner: "", visits: 0, listed_date: "2025-01", tier: "premium", longDescription: "Sony's flagship gaming division since 1994, known for iconic PlayStation consoles, immersive exclusive titles, and the DualSense controller.", popularProduct: { name: "PlayStation 5", image: "https://upload.wikimedia.org/wikipedia/commons/7/77/Black_and_white_Playstation_5_base_edition_with_controller.png", description: "Next-generation gaming console featuring ultra-fast SSD loading, 4K ray tracing, and the DualSense haptic controller." } },
    { id: 19, name: "Valve", logo: "VL", category: "Games", description: "PC gaming platform Steam, Steam Deck handhelds, and iconic game franchises.", url: "https://www.valvesoftware.com", banner: "", visits: 0, listed_date: "2025-02", tier: "pro" },
    { id: 20, name: "Analogue", logo: "AN", category: "Games", description: "Precision-engineered FPGA hardware consoles for classic video game cartridges.", url: "https://www.analogue.co", banner: "", visits: 0, listed_date: "2025-03", tier: "classic" },
    { id: 21, name: "Playdate", logo: "PD", category: "Games", description: "Pocket-sized yellow handheld gaming system featuring a mechanical crank.", url: "https://play.date", banner: "", visits: 0, listed_date: "2025-04", tier: "classic" },
    { id: 22, name: "Diptyque", logo: "DP", category: "Everyday Life", description: "Parisian maison crafting artisanal scented candles, perfumes, and home objects.", url: "https://www.diptyqueparis.com", banner: "", visits: 0, listed_date: "2025-05", tier: "pro" },
    { id: 24, name: "Snow Peak", logo: "SP", category: "Everyday Life", description: "Japanese titanium cookware, minimalist homeware, and outdoor living gear.", url: "https://www.snowpeak.com", banner: "", visits: 0, listed_date: "2025-07", tier: "pro" },
    { id: 25, name: "Taschen", logo: "TS", category: "Books", description: "Illustrated art, architecture, design, and photography books of notable craft.", url: "https://www.taschen.com", banner: "", visits: 0, listed_date: "2025-08", tier: "pro" },
    { id: 26, name: "Phaidon", logo: "PH", category: "Books", description: "Global publisher of creative arts, culinary, design, and visual culture books.", url: "https://www.phaidon.com", banner: "", visits: 0, listed_date: "2025-09", tier: "classic" },
    { id: 27, name: "New Directions", logo: "ND", category: "Books", description: "Independent publishing house dedicated to literary fiction, poetry, and essays.", url: "https://www.ndbooks.com", banner: "", visits: 0, listed_date: "2025-10", tier: "classic" },
    { id: 28, name: "Teenage Engineering", logo: "TE", category: "Technology", description: "Swedish design studio building compact synthesizers, audio gear, and electronics.", url: "https://teenage.engineering", banner: "", visits: 0, listed_date: "2025-11", tier: "pro" },
    { id: 29, name: "Nothing", logo: "NO", category: "Technology", description: "Consumer technology company creating transparent-design smartphones and audio.", url: "https://nothing.tech", banner: "", visits: 0, listed_date: "2025-12", tier: "classic" },
    { id: 30, name: "Keychron", logo: "KC", category: "Technology", description: "Customizable wireless mechanical keyboards designed for creators and developers.", url: "https://www.keychron.com", banner: "", visits: 0, listed_date: "2026-01", tier: "classic" },
    { id: 23, name: "Hay", logo: "HY", category: "Everyday Life", description: "Contemporary Danish furniture, lighting, and everyday home accessories.", url: "https://www.hay.com", banner: "", visits: 0, listed_date: "2025-06", tier: "classic" }, { id: 31, name: "Rockstar Games", logo: "R★", category: "Games", description: "Video game publisher known for Grand Theft Auto and Red Dead Redemption.", url: "https://www.rockstargames.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "premium", longDescription: "Acclaimed video game publisher and developer founded in 1998, famous for crafting groundbreaking open-world franchises including Grand Theft Auto and Red Dead Redemption.", popularProduct: { name: "Grand Theft Auto V", image: "images/rockstar_gfm.png", description: "Record-breaking open-world action-adventure game set across Los Santos and Blaine County." } }, { id: 32, name: "Team Cherry", logo: "TC", category: "Games", description: "Independent Australian game studio behind Hollow Knight and Silksong.", url: "https://www.teamcherry.com.au", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 33, name: "Jako", logo: "J", category: "Sports", description: "German sportswear and team equipment manufacturer.", url: "https://www.jako.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 34, name: "Bosch", logo: "B", category: "Technology", description: "German engineering, home appliances, and power tools company.", url: "https://www.bosch.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 35, name: "IKEA", logo: "IK", category: "Everyday Life", description: "Swedish-founded multinational furniture and home accessories retailer.", url: "https://www.ikea.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "premium", longDescription: "Swedish multinational home furnishings giant founded in 1943, known worldwide for democratic flat-pack design, modular storage, and iconic showrooms.", popularProduct: { name: "BILLY Bookcase", image: "https://upload.wikimedia.org/wikipedia/commons/4/4d/Ikea_Billy_bookcase.jpg", description: "Iconic modular bookcase designed in 1979 and loved in millions of homes worldwide." } }, { id: 36, name: "Marjane", logo: "M", category: "Everyday Life", description: "Leading Moroccan hypermarket and retail group.", url: "https://www.marjane.ma", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 37, name: "Nutella", logo: "N", category: "Food", description: "Iconic hazelnut cocoa spread brand.", url: "https://www.nutella.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 38, name: "Ferrero", logo: "F", category: "Food", description: "Italian multinational confectionery company behind Nutella and Ferrero Rocher.", url: "https://www.ferrero.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 39, name: "Nestlé", logo: "NE", category: "Food", description: "Swiss multinational food and beverage conglomerate.", url: "https://www.nestle.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "premium", longDescription: "Swiss multinational food and drink conglomerate founded in 1866, producing household staples across coffee, confectionery, dairy, and nutrition worldwide.", popularProduct: { name: "KitKat", image: "https://upload.wikimedia.org/wikipedia/commons/d/dd/KitKat.jpg", description: "World-famous crispy wafer fingers coated in smooth milk chocolate." } }, { id: 40, name: "Nespresso", logo: "NP", category: "Food", description: "Coffee machines and portioned espresso capsules brand.", url: "https://www.nespresso.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 41, name: "Take-Two Interactive", logo: "T2", category: "Games", description: "American video game holding company owning Rockstar Games and 2K.", longDescription: "Major American video game holding company owning Rockstar Games, 2K, and Zynga, behind some of the biggest franchises in gaming.", popularProduct: { name: "Grand Theft Auto Franchise", image: "images/rockstar_gfm.png", description: "Blockbuster open-world action-adventure series published through Rockstar Games." }, url: "https://www.take2games.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "premium" }, { id: 42, name: "Sony", logo: "S", category: "Technology", description: "Japanese multinational technology and entertainment conglomerate.", longDescription: "Japanese multinational technology and entertainment powerhouse behind PlayStation, Bravia TVs, Alpha cameras, and Sony Music.", popularProduct: { name: "Sony Alpha 1", image: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Sony_Alpha_1.jpg", description: "Flagship full-frame mirrorless camera delivering 50MP resolution, 30 fps shooting, and 8K video." }, url: "https://www.sony.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "premium" }, { id: 43, name: "Amer Sports", logo: "AS", category: "Sports", description: "Global sporting goods group owning Salomon and Arc'teryx.", url: "https://www.amersports.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 44, name: "H&M Group", logo: "HM", category: "Fashion", description: "Swedish multinational fashion group owning COS and H&M.", url: "https://hmgroup.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 45, name: "McDonald's", logo: "M", category: "Food", description: "Global fast-food restaurant chain famous for burgers and fries.", longDescription: "World's largest fast-food restaurant chain founded in 1940, serving iconic burgers, fries, and McCafé across more than 100 countries.", popularProduct: { name: "Big Mac", image: "https://upload.wikimedia.org/wikipedia/commons/b/b8/Big_Mac_hamburger_with_clear_background.png", description: "Signature double-layer burger with special Big Mac sauce, lettuce, cheese, pickles, and onions." }, url: "https://www.mcdonalds.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "premium" }, { id: 46, name: "Burger King", logo: "BK", category: "Food", description: "International fast-food burger chain known for the Whopper.", url: "https://www.burgerking.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 47, name: "Wendy's", logo: "W", category: "Food", description: "American fast-food restaurant chain known for square beef burgers.", url: "https://www.wendys.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 48, name: "Dave's Hot Chicken", logo: "DHC", category: "Food", description: "Nashville-style hot chicken tenders and sliders restaurant chain.", url: "https://www.daveshotchicken.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 49, name: "Taco Bell", logo: "TB", category: "Food", description: "American-based Mexican-inspired fast-food restaurant chain.", url: "https://www.tacobell.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 50, name: "Pepsi", logo: "P", category: "Food", description: "Iconic carbonated cola soft drink brand by PepsiCo.", url: "https://www.pepsi.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "pro" }, { id: 51, name: "Coca-Cola", logo: "CC", category: "Food", description: "World-famous carbonated soft drink brand.", url: "https://www.coca-cola.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "premium", longDescription: "Iconic American beverage company founded in 1892, creator of the world's most recognizable sparkling soft drink and global refreshment portfolio.", popularProduct: { name: "Coca-Cola Classic", image: "https://upload.wikimedia.org/wikipedia/commons/a/af/Coca-cola_bottle.jpg", description: "The original sparkling cola served in its signature contour glass bottle." } }, { id: 52, name: "Haribo", logo: "H", category: "Food", description: "German confectionery company famous for Goldbears gummy candy.", url: "https://www.haribo.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 53, name: "McCain", logo: "MC", category: "Food", description: "Canadian multinational frozen food and potato products brand.", url: "https://www.mccain.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 54, name: "Supercell", logo: "SC", category: "Games", description: "Finnish mobile game development company behind Clash of Clans and Brawl Stars.", url: "https://supercell.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "pro" }, { id: 55, name: "Grand Theft Auto V", logo: "GTA", category: "Games", description: "Open-world action-adventure game set in Los Santos.", url: "https://www.rockstargames.com/gta-v", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 56, name: "Red Dead Redemption 2", logo: "RDR", category: "Games", description: "Epic Western action-adventure game set in the American frontier.", url: "https://www.rockstargames.com/reddeadredemption2", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 57, name: "Hollow Knight", logo: "HK", category: "Games", description: "Critically acclaimed 2D Metroidvania action-adventure set in Hallownest.", url: "https://www.hollowknight.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "pro" }, { id: 58, name: "Hades", logo: "HD", category: "Games", description: "Award-winning roguelike dungeon crawler set in the Greek Underworld.", url: "https://www.supergiantgames.com/games/hades", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 59, name: "Subnautica", logo: "SN", category: "Games", description: "Underwater survival adventure game set on an alien ocean planet.", url: "https://unknownworlds.com/subnautica", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 60, name: "Minecraft", logo: "MC", category: "Games", description: "Best-selling sandbox building and survival game.", url: "https://www.minecraft.net", banner: "", visits: 0, listed_date: "2026-12-12", tier: "pro" }, { id: 61, name: "The Last of Us Part II", logo: "TLOU", category: "Games", description: "Narrative action-adventure game set in a post-apocalyptic United States.", url: "https://www.playstation.com/games/the-last-of-us-part-ii", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 62, name: "Portal 2", logo: "P2", category: "Games", description: "Cult first-person puzzle-platformer featuring Aperture Science and GLaDOS.", url: "https://store.steampowered.com/app/620/Portal_2", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 63, name: "Half-Life", logo: "HL", category: "Games", description: "Groundbreaking sci-fi first-person shooter starring Gordon Freeman.", url: "https://www.half-life.com", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 64, name: "Clash of Clans", logo: "COC", category: "Games", description: "Iconic mobile strategy game where players build villages and battle clans.", url: "https://supercell.com/en/games/clashofclans", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 65, name: "Brawl Stars", logo: "BS", category: "Games", description: "Fast-paced 3v3 multiplayer mobile brawler and battle royale game.", url: "https://supercell.com/en/games/brawlstars", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 66, name: "Undertale", logo: "UT", category: "Games", description: "Cult 2D indie RPG where you can spare or battle monsters in the Underground.", url: "https:\x2f\x2fundertale\x2ecom", banner: "", visits: 0, listed_date: "2026-12-12", tier: "pro" }, { id: 67, name: "Hollow Knight: Silksong", logo: "HKS", category: "Games", description: "Sequel to Hollow Knight starring Hornet exploring the kingdom of Pharloom.", url: "https:\x2f\x2fhollowknightsilksong\x2ecom", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 68, name: "Terraria", logo: "TR", category: "Games", description: "2D sandbox adventure game of digging, crafting, building, and boss battles.", url: "https:\x2f\x2fterraria\x2eorg", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 69, name: "Celeste", logo: "CL", category: "Games", description: "Acclaimed precision platformer about climbing Celeste Mountain.", url: "https:\x2f\x2fwww\x2ecelestegame\x2ecom", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 70, name: "Deltarune", logo: "DR", category: "Games", description: "Episodic indie RPG by Toby Fox featuring Kris, Susie, and Ralsei.", url: "https:\x2f\x2fdeltarune\x2ecom", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 71, name: "Fanta", logo: "FT", category: "Food", description: "Global fruit-flavored carbonated soft drink brand by The Coca-Cola Company.", url: "https:\x2f\x2fwww\x2efanta\x2ecom", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 72, name: "Sprite", logo: "SP", category: "Food", description: "Crisp lemon-lime sparkling soft drink brand by The Coca-Cola Company.", url: "https:\x2f\x2fwww\x2esprite\x2ecom", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 73, name: "Orangina", logo: "OR", category: "Food", description: "Iconic lightly carbonated citrus beverage made with real orange pulp.", url: "https:\x2f\x2fwww\x2eorangina\x2eeu", banner: "", visits: 0, listed_date: "2026-12-12", tier: "classic" }, { id: 74, name: "Subway Surfers", logo: "SS", category: "Games", description: "World's most downloaded endless runner mobile game.", url: "https:\x2f\x2fsubwaysurfers\x2ecom", banner: "", visits: 0, listed_date: "2026-12-12", tier: "pro" }, { id: 75, name: "KFC", logo: "KFC", category: "Food", description: "Global fried chicken fast-food restaurant chain founded in Kentucky.", url: "https:\x2f\x2fwww\x2ekfc\x2ecom", banner: "", visits: 0, listed_date: "2026-12-12", tier: "pro" },
];
DEFAULT_BRANDS.push(    { id: 76, name: "Puma", logo: "PM", category: "Sports", description: "German athletic and casual footwear, apparel, and sportswear.", url: "https://www.puma.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 77, name: "Under Armour", logo: "UA", category: "Sports", description: "Performance athletic apparel, footwear, and sports accessories.", url: "https://www.underarmour.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 78, name: "Reebok", logo: "RB", category: "Sports", description: "Fitness footwear, training apparel, and heritage sneakers.", url: "https://www.reebok.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 79, name: "Asics", logo: "AS", category: "Sports", description: "Japanese athletic equipment and technical running footwear.", url: "https://www.asics.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 80, name: "On", logo: "ON", category: "Sports", description: "Swiss-engineered running shoes featuring CloudTec cushioning.", url: "https://www.on.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 81, name: "Hoka", logo: "HK", category: "Sports", description: "Maximalist cushioned running and trail footwear.", url: "https://www.hoka.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 82, name: "Lululemon", logo: "LL", category: "Sports", description: "Technical athletic apparel for yoga, running, and training.", url: "https://shop.lululemon.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 83, name: "Vans", logo: "VN", category: "Sports", description: "Skateboarding shoes, streetwear apparel, and classic canvas sneakers.", url: "https://www.vans.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 84, name: "Converse", logo: "CV", category: "Sports", description: "Iconic Chuck Taylor canvas sneakers and lifestyle footwear.", url: "https://www.converse.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 85, name: "The North Face", logo: "NF", category: "Sports", description: "Outdoor recreation outerwear, backpacks, and expedition gear.", url: "https://www.thenorthface.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 86, name: "Columbia", logo: "CB", category: "Sports", description: "Outdoor sportswear, waterproof jackets, and hiking footwear.", url: "https://www.columbia.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 87, name: "Wilson", logo: "WL", category: "Sports", description: "Sports equipment maker known for tennis rackets and basketballs.", url: "https://www.wilson.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 88, name: "Yonex", logo: "YN", category: "Sports", description: "Japanese manufacturer of badminton, tennis, and golf equipment.", url: "https://www.yonex.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 89, name: "Decathlon", logo: "DC", category: "Sports", description: "French sporting goods retailer offering gear across dozens of sports.", url: "https://www.decathlon.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 90, name: "Zara", logo: "ZR", category: "Fashion", description: "Spanish fast-fashion retailer offering contemporary apparel and accessories.", url: "https://www.zara.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 91, name: "Mango", logo: "MG", category: "Fashion", description: "Barcelona-based fashion brand for modern clothing and accessories.", url: "https://shop.mango.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 92, name: "Bershka", logo: "BK", category: "Fashion", description: "Youth-oriented trendy clothing, streetwear, and footwear.", url: "https://www.bershka.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 93, name: "Pull&Bear", logo: "PB", category: "Fashion", description: "Casual urban fashion and everyday apparel for young adults.", url: "https://www.pullandbear.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 94, name: "Stradivarius", logo: "ST", category: "Fashion", description: "Contemporary women's fashion, footwear, and seasonal accessories.", url: "https://www.stradivarius.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 95, name: "Massimo Dutti", logo: "MD", category: "Fashion", description: "Refined tailoring, smart-casual apparel, and leather accessories.", url: "https://www.massimodutti.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 96, name: "Levi's", logo: "LV", category: "Fashion", description: "Heritage American denim brand famous for iconic 501 jeans.", url: "https://www.levi.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 97, name: "Ralph Lauren", logo: "RL", category: "Fashion", description: "Classic American luxury fashion and Polo apparel.", url: "https://www.ralphlauren.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 98, name: "Lacoste", logo: "LC", category: "Fashion", description: "French lifestyle brand known for iconic crocodile polo shirts.", url: "https://www.lacoste.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 99, name: "Tommy Hilfiger", logo: "TH", category: "Fashion", description: "Preppy American sportswear, denim, and lifestyle apparel.", url: "https://www.tommy.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 100, name: "Calvin Klein", logo: "CK", category: "Fashion", description: "Minimalist fashion house known for denim, underwear, and fragrances.", url: "https://www.calvinklein.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 101, name: "Supreme", logo: "SP", category: "Fashion", description: "New York skateboarding and streetwear brand with limited drops.", url: "https://www.supremenewyork.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 102, name: "Stüssy", logo: "SY", category: "Fashion", description: "California-born streetwear label rooted in surf and skate culture.", url: "https://www.stussy.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 103, name: "Balenciaga", logo: "BL", category: "Fashion", description: "Parisian luxury fashion house known for avant-garde silhouettes.", url: "https://www.balenciaga.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 104, name: "Prada", logo: "PR", category: "Fashion", description: "Italian luxury fashion house crafting leather goods and ready-to-wear.", url: "https://www.prada.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 105, name: "Xbox", logo: "XB", category: "Games", description: "Microsoft gaming consoles, Xbox Game Pass, and first-party studios.", url: "https://www.xbox.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 106, name: "Ubisoft", logo: "UB", category: "Games", description: "French video game publisher behind Assassin's Creed and Far Cry.", url: "https://www.ubisoft.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 107, name: "Electronic Arts", logo: "EA", category: "Games", description: "Global video game publisher known for EA Sports, Apex, and Sims.", url: "https://www.ea.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 108, name: "Capcom", logo: "CP", category: "Games", description: "Japanese developer behind Resident Evil, Monster Hunter, and Street Fighter.", url: "https://www.capcom.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 109, name: "Square Enix", logo: "SE", category: "Games", description: "Japanese game publisher famous for Final Fantasy and Dragon Quest.", url: "https://www.square-enix-games.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 110, name: "FromSoftware", logo: "FS", category: "Games", description: "Japanese studio acclaimed for Dark Souls, Bloodborne, and Elden Ring.", url: "https://www.fromsoftware.jp", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 111, name: "CD Projekt Red", logo: "CD", category: "Games", description: "Polish RPG developer behind The Witcher series and Cyberpunk 2077.", url: "https://www.cdprojektred.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 112, name: "Elden Ring", logo: "ER", category: "Games", description: "Award-winning open-world action RPG created by FromSoftware.", url: "https://en.bandainamcoent.eu/elden-ring/elden-ring", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 113, name: "Baldur's Gate 3", logo: "BG", category: "Games", description: "Turn-based fantasy role-playing game developed by Larian Studios.", url: "https://baldursgate3.game", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 114, name: "Cyberpunk 2077", logo: "C7", category: "Games", description: "Open-world sci-fi action-adventure RPG set in Night City.", url: "https://www.cyberpunk.net", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 115, name: "Stardew Valley", logo: "SV", category: "Games", description: "Beloved indie farming and life simulation RPG by ConcernedApe.", url: "https://www.stardewvalley.net", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 116, name: "Cuphead", logo: "CH", category: "Games", description: "Run-and-gun action game featuring 1930s hand-drawn cartoon visuals.", url: "https://cupheadgame.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 117, name: "Dead Cells", logo: "DC", category: "Games", description: "Fast-paced roguevania action platformer by Motion Twin.", url: "https://dead-cells.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 118, name: "Genshin Impact", logo: "GI", category: "Games", description: "Open-world action RPG set in the fantasy world of Teyvat.", url: "https://genshin.hoyoverse.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 119, name: "Roblox", logo: "RB", category: "Games", description: "Global online platform for user-created games and virtual experiences.", url: "https://www.roblox.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 120, name: "Zara Home", logo: "ZH", category: "Everyday Life", description: "Contemporary home decor, bedding, tableware, and interior textiles.", url: "https://www.zarahome.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 121, name: "Dyson", logo: "DY", category: "Everyday Life", description: "British engineering company known for vacuums, air purifiers, and hair care.", url: "https://www.dyson.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 122, name: "Philips", logo: "PH", category: "Everyday Life", description: "Dutch technology company offering personal care, lighting, and home appliances.", url: "https://www.philips.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 123, name: "Braun", logo: "BR", category: "Everyday Life", description: "German consumer products brand renowned for grooming and kitchen appliances.", url: "https://www.braun.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 124, name: "Le Creuset", logo: "LC", category: "Everyday Life", description: "French cookware maker famous for colorful enameled cast-iron Dutch ovens.", url: "https://www.lecreuset.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 125, name: "Stanley", logo: "SL", category: "Everyday Life", description: "Durable insulated drinkware, thermoses, and outdoor food containers.", url: "https://www.stanley1913.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 126, name: "Yeti", logo: "YT", category: "Everyday Life", description: "Rugged coolers, vacuum-insulated drinkware, and outdoor gear.", url: "https://www.yeti.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 127, name: "Hydro Flask", logo: "HF", category: "Everyday Life", description: "Insulated stainless-steel water bottles and outdoor hydration gear.", url: "https://www.hydroflask.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 128, name: "Rimowa", logo: "RM", category: "Everyday Life", description: "German luxury luggage maker known for grooved aluminum suitcases.", url: "https://www.rimowa.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 129, name: "Samsonite", logo: "SS", category: "Everyday Life", description: "Global luggage manufacturer offering durable travel bags and suitcases.", url: "https://www.samsonite.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 130, name: "Sephora", logo: "SP", category: "Everyday Life", description: "Multinational beauty retailer offering skincare, makeup, and fragrances.", url: "https://www.sephora.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 131, name: "The Body Shop", logo: "BS", category: "Everyday Life", description: "Ethical skincare, body care, and cosmetics inspired by natural ingredients.", url: "https://www.thebodyshop.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 132, name: "Lush", logo: "LS", category: "Everyday Life", description: "Fresh handmade cosmetics, bath bombs, soaps, and hair care.", url: "https://www.lush.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 133, name: "Carrefour", logo: "CF", category: "Everyday Life", description: "French multinational supermarket and hypermarket retail group.", url: "https://www.carrefour.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 134, name: "HarperCollins", logo: "HC", category: "Books", description: "Major global book publisher spanning fiction, non-fiction, and reference.", url: "https://www.harpercollins.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 135, name: "Simon & Schuster", logo: "SS", category: "Books", description: "Publishing house known for bestselling fiction, biographies, and audiobooks.", url: "https://www.simonandschuster.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 136, name: "Hachette", logo: "HA", category: "Books", description: "International publishing group across literature, education, and illustrated books.", url: "https://www.hachette.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 137, name: "Macmillan", logo: "MM", category: "Books", description: "Global publisher of trade books, academic works, and educational resources.", url: "https://www.macmillan.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 138, name: "Scholastic", logo: "SC", category: "Books", description: "Publisher and distributor of children's books and educational materials.", url: "https://www.scholastic.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 139, name: "Bloomsbury", logo: "BL", category: "Books", description: "Independent British publisher known for literary fiction and Harry Potter.", url: "https://www.bloomsbury.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 140, name: "Gallimard", logo: "GL", category: "Books", description: "Prestigious French publishing house of classic and contemporary literature.", url: "https://www.gallimard.fr", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 141, name: "Kodansha", logo: "KD", category: "Books", description: "Japanese publishing company behind renowned manga and literary works.", url: "https://www.kodansha.co.jp", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 142, name: "Shueisha", logo: "SH", category: "Books", description: "Japanese publisher of Weekly Shonen Jump and iconic manga series.", url: "https://www.shueisha.co.jp", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 143, name: "VIZ Media", logo: "VZ", category: "Books", description: "Publisher and distributor of manga, anime, and Japanese pop culture.", url: "https://www.viz.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 144, name: "O'Reilly Media", logo: "OR", category: "Books", description: "Technical book publisher and learning platform for software and technology.", url: "https://www.oreilly.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 145, name: "Assouline", logo: "AS", category: "Books", description: "Luxury publisher of illustrated books on fashion, art, travel, and design.", url: "https://www.assouline.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 146, name: "Moleskine", logo: "MK", category: "Books", description: "Italian maker of iconic hardcover notebooks, planners, and journals.", url: "https://www.moleskine.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 147, name: "Leuchtturm1917", logo: "LT", category: "Books", description: "German stationery brand crafting numbered notebooks and planners.", url: "https://www.leuchtturm1917.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 148, name: "Apple", logo: "AP", category: "Technology", description: "Consumer electronics, iPhone, Mac, iPad, and software ecosystem.", url: "https://www.apple.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 149, name: "Samsung", logo: "SM", category: "Technology", description: "Global electronics leader in Galaxy smartphones, TVs, and appliances.", url: "https://www.samsung.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 150, name: "Google", logo: "GG", category: "Technology", description: "Technology company offering Pixel devices, Nest smart home, and search.", url: "https://store.google.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 151, name: "Microsoft", logo: "MS", category: "Technology", description: "Software and hardware giant behind Windows, Surface, and cloud services.", url: "https://www.microsoft.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 152, name: "Dell", logo: "DL", category: "Technology", description: "American computer company building XPS laptops, monitors, and servers.", url: "https://www.dell.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 153, name: "HP", logo: "HP", category: "Technology", description: "Personal computers, printers, and workplace technology solutions.", url: "https://www.hp.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 154, name: "Lenovo", logo: "LN", category: "Technology", description: "Global PC maker known for ThinkPad, Yoga laptops, and tablets.", url: "https://www.lenovo.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 155, name: "Asus", logo: "AS", category: "Technology", description: "Taiwanese hardware maker known for ZenBook, ROG gaming, and components.", url: "https://www.asus.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 156, name: "Logitech", logo: "LG", category: "Technology", description: "Swiss computer peripherals maker of mice, keyboards, and webcams.", url: "https://www.logitech.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 157, name: "Razer", logo: "RZ", category: "Technology", description: "Gaming hardware brand offering laptops, mice, keyboards, and headsets.", url: "https://www.razer.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 158, name: "Bose", logo: "BS", category: "Technology", description: "Audio equipment company famous for noise-canceling headphones and speakers.", url: "https://www.bose.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 159, name: "Sennheiser", logo: "SN", category: "Technology", description: "German audio specialist crafting studio headphones and microphones.", url: "https://www.sennheiser.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 160, name: "Canon", logo: "CN", category: "Technology", description: "Japanese imaging company known for EOS cameras, lenses, and printers.", url: "https://www.canon.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 161, name: "DJI", logo: "DJ", category: "Technology", description: "World leader in camera drones, gimbals, and action imaging gear.", url: "https://www.dji.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 162, name: "Starbucks", logo: "SB", category: "Food", description: "Global coffeehouse chain known for espresso drinks and roasted beans.", url: "https://www.starbucks.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 163, name: "Subway", logo: "SW", category: "Food", description: "Fast-food restaurant chain specializing in made-to-order submarine sandwiches.", url: "https://www.subway.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 164, name: "Domino's", logo: "DM", category: "Food", description: "Multinational pizza delivery and carryout restaurant chain.", url: "https://www.dominos.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 165, name: "Pizza Hut", logo: "PH", category: "Food", description: "International pizza restaurant chain known for pan pizza and wings.", url: "https://www.pizzahut.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 166, name: "Popeyes", logo: "PP", category: "Food", description: "Louisiana-style fried chicken restaurant chain and biscuit kitchen.", url: "https://www.popeyes.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 167, name: "Chipotle", logo: "CP", category: "Food", description: "Fast-casual restaurant chain serving burritos, bowls, and tacos.", url: "https://www.chipotle.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 168, name: "Five Guys", logo: "FG", category: "Food", description: "American fast-casual chain famous for handcrafted burgers and fries.", url: "https://www.fiveguys.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 169, name: "Red Bull", logo: "RB", category: "Food", description: "Austrian energy drink brand and global motorsport and extreme sports sponsor.", url: "https://www.redbull.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 170, name: "Monster Energy", logo: "ME", category: "Food", description: "Energy drink brand offering classic and zero-sugar beverage lines.", url: "https://www.monsterenergy.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 171, name: "Schweppes", logo: "SC", category: "Food", description: "Classic carbonated beverage brand known for tonic water and ginger ale.", url: "https://www.schweppes.eu", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 172, name: "Lipton", logo: "LP", category: "Food", description: "Global tea brand offering hot teas, iced teas, and infusions.", url: "https://www.lipton.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 173, name: "Oreo", logo: "OR", category: "Food", description: "Iconic chocolate sandwich cookie with sweet vanilla creme filling.", url: "https://www.oreo.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 174, name: "Pringles", logo: "PR", category: "Food", description: "Stackable saddle-shaped potato crisps in signature cylindrical cans.", url: "https://www.pringles.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" },    { id: 175, name: "Lindt", logo: "LD", category: "Food", description: "Swiss chocolatier famed for Lindor truffles and fine chocolate bars.", url: "https://www.lindt.com", banner: "", visits: 0, listed_date: "2026-12-14", tier: "classic" }, { id: 176, name: "Netflix", logo: "NF", category: "Movies & TV", description: "Global streaming service known for original series, films, documentaries, and stand-up specials.", url: "https://www.netflix.com", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 177, name: "Disney+", logo: "D+", category: "Movies & TV", description: "Streaming home of Disney, Pixar, Marvel, Star Wars, and National Geographic.", url: "https://www.disneyplus.com", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 178, name: "HBO", logo: "HBO", category: "Movies & TV", description: "Prestige television network behind critically acclaimed drama series and documentaries.", url: "https://www.hbo.com", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 179, name: "Prime Video", logo: "PV", category: "Movies & TV", description: "Amazon's streaming platform featuring original series, blockbusters, and live sports.", url: "https://www.primevideo.com", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 180, name: "Crunchyroll", logo: "CR", category: "Movies & TV", description: "Leading streaming destination for anime series, simulcasts, and animated films.", url: "https://www.crunchyroll.com", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 181, name: "A24", logo: "A24", category: "Movies & TV", description: "Independent entertainment company behind acclaimed films and television series.", url: "https://a24films.com", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 182, name: "Pixar", logo: "PX", category: "Movies & TV", description: "Pioneering animation studio creator of Toy Story, Finding Nemo, and Inside Out.", url: "https://www.pixar.com", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 183, name: "Studio Ghibli", logo: "SG", category: "Movies & TV", description: "Legendary Japanese animation studio founded by Hayao Miyazaki and Isao Takahata.", url: "https://www.ghibli.jp", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 184, name: "Warner Bros.", logo: "WB", category: "Movies & TV", description: "Iconic American film and television studio behind classic and modern blockbusters.", url: "https://www.warnerbros.com", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 185, name: "Universal Pictures", logo: "UP", category: "Movies & TV", description: "One of Hollywood's oldest major film studios producing global theatrical hits.", url: "https://www.universalpictures.com", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 186, name: "Breaking Bad", logo: "BB", category: "Movies & TV", description: "Acclaimed crime drama series created by Vince Gilligan about Walter White.", url: "https://www.sonypictures.com/tv/breakingbad", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 187, name: "Attack on Titan", logo: "AoT", category: "Movies & TV", description: "Dark fantasy anime series adapted from Hajime Isayama's bestselling manga.", url: "https://www.crunchyroll.com/series/GR751KNZY/attack-on-titan", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 188, name: "Inception", logo: "IN", category: "Movies & TV", description: "Mind-bending sci-fi heist thriller written and directed by Christopher Nolan.", url: "https://www.warnerbros.com/movies/inception", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 189, name: "Interstellar", logo: "IS", category: "Movies & TV", description: "Epic science fiction film exploring space travel, time dilation, and survival.", url: "https://www.paramountmovies.com/movies/interstellar", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" }, { id: 190, name: "Spirited Away", logo: "SA", category: "Movies & TV", description: "Academy Award-winning animated fantasy film directed by Hayao Miyazaki.", url: "https://www.ghibli.jp/works/chihiro/", banner: "", visits: 0, listed_date: "2026-12-19", tier: "classic" });DEFAULT_BRANDS.push( { id: 191, name: "Apple TV+", logo: "AT", category: "Movies & TV", description: "Apple's subscription streaming service featuring original films, dramas, and documentaries.", url: "https://tv.apple.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 192, name: "Hulu", logo: "HL", category: "Movies & TV", description: "U.S. streaming platform offering current TV episodes, classic series, and original programming.", url: "https://www.hulu.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 193, name: "Paramount+", logo: "P+", category: "Movies & TV", description: "Streaming service from Paramount featuring CBS shows, Paramount films, and originals.", url: "https://www.paramountplus.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 194, name: "Peacock", logo: "PC", category: "Movies & TV", description: "NBCUniversal streaming service with NBC shows, Universal movies, live sports, and news.", url: "https://www.peacocktv.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 195, name: "Mubi", logo: "MB", category: "Movies & TV", description: "Curated streaming service dedicated to independent, arthouse, and international cinema.", url: "https://mubi.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 196, name: "Shudder", logo: "SH", category: "Movies & TV", description: "AMC Networks streaming service focused on horror, thriller, and supernatural films and series.", url: "https://www.shudder.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 197, name: "Tubi", logo: "TB", category: "Movies & TV", description: "Free ad-supported streaming service with a large library of movies and television shows.", url: "https://tubitv.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 198, name: "Pluto TV", logo: "PT", category: "Movies & TV", description: "Free ad-supported streaming television service offering live channels and on-demand titles.", url: "https://pluto.tv", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 199, name: "Rakuten TV", logo: "RT", category: "Movies & TV", description: "Digital video-on-demand and free streaming platform operated by Rakuten.", url: "https://www.rakuten.tv", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 200, name: "Canal+", logo: "C+", category: "Movies & TV", description: "French premium television and streaming service featuring cinema, series, and live sports.", url: "https://www.canalplus.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 201, name: "Arte", logo: "AR", category: "Movies & TV", description: "Franco-German cultural television network and streaming platform for documentaries and cinema.", url: "https://www.arte.tv", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 202, name: "BBC iPlayer", logo: "BP", category: "Movies & TV", description: "BBC's on-demand streaming platform featuring British dramas, comedies, news, and documentaries.", url: "https://www.bbc.co.uk/iplayer", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 203, name: "BritBox", logo: "BB", category: "Movies & TV", description: "Subscription streaming service dedicated to British television series, mysteries, and classics.", url: "https://www.britbox.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 204, name: "Criterion Channel", logo: "CC", category: "Movies & TV", description: "Cinephile streaming service offering restored classic and contemporary world cinema.", url: "https://www.criterionchannel.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 205, name: "Shahid", logo: "SD", category: "Movies & TV", description: "Leading Arabic streaming platform from MBC Group featuring regional series, films, and live TV.", url: "https://shahid.mbc.net", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 206, name: "Sony Pictures", logo: "SP", category: "Movies & TV", description: "Major American entertainment conglomerate producing and distributing global films and TV.", url: "https://www.sonypictures.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 207, name: "Columbia Pictures", logo: "CP", category: "Movies & TV", description: "Historic Hollywood film studio owned by Sony Pictures behind iconic cinema classics.", url: "https://www.sonypictures.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 208, name: "Paramount Pictures", logo: "PP", category: "Movies & TV", description: "One of the oldest major Hollywood film studios, known for global franchises and classics.", url: "https://www.paramountpictures.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 209, name: "20th Century Studios", logo: "TC", category: "Movies & TV", description: "Major American film studio producing blockbuster franchises and acclaimed dramas.", url: "https://www.20thcenturystudios.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 210, name: "Walt Disney Animation Studios", logo: "WD", category: "Movies & TV", description: "Legendary animation studio behind timeless hand-drawn and computer-animated feature films.", url: "https://disneyanimation.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 211, name: "DreamWorks Animation", logo: "DW", category: "Movies & TV", description: "American animation studio known for Shrek, Kung Fu Panda, and How to Train Your Dragon.", url: "https://www.dreamworks.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 212, name: "Illumination", logo: "IL", category: "Movies & TV", description: "Animation studio creator of the Despicable Me, Minions, and Sing film franchises.", url: "https://www.illumination.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 213, name: "Lionsgate", logo: "LG", category: "Movies & TV", description: "Major studio behind John Wick, The Hunger Games, and Saw film franchises.", url: "https://www.lionsgate.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 214, name: "Metro-Goldwyn-Mayer", logo: "MG", category: "Movies & TV", description: "Iconic Hollywood studio famous for the James Bond and Rocky film franchises.", url: "https://www.mgm.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 215, name: "New Line Cinema", logo: "NL", category: "Movies & TV", description: "Film production studio known for The Lord of the Rings trilogy and The Conjuring universe.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 216, name: "Lucasfilm", logo: "LF", category: "Movies & TV", description: "Film and television production company behind the Star Wars and Indiana Jones franchises.", url: "https://www.lucasfilm.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 217, name: "Marvel Studios", logo: "MS", category: "Movies & TV", description: "Film and television studio producing the Marvel Cinematic Universe superhero franchise.", url: "https://www.marvel.com/movies", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 218, name: "DC Studios", logo: "DC", category: "Movies & TV", description: "Warner Bros. Discovery studio overseeing films and series based on DC Comics characters.", url: "https://www.dc.com/movies", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 219, name: "Searchlight Pictures", logo: "SL", category: "Movies & TV", description: "Specialty film studio known for acclaimed independent, auteur, and award-winning cinema.", url: "https://www.searchlightpictures.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 220, name: "Focus Features", logo: "FF", category: "Movies & TV", description: "Universal Pictures specialty division producing prestige and independent feature films.", url: "https://www.focusfeatures.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 221, name: "Neon", logo: "NE", category: "Movies & TV", description: "Independent film production and distribution company known for bold international cinema.", url: "https://neonrated.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 222, name: "Blumhouse Productions", logo: "BH", category: "Movies & TV", description: "Film and television studio renowned for acclaimed low-budget horror and thriller hits.", url: "https://www.blumhouse.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 223, name: "Toei Animation", logo: "TA", category: "Movies & TV", description: "Historic Japanese animation studio behind Dragon Ball, One Piece, and Sailor Moon.", url: "https://www.toei-animation.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 224, name: "MAPPA", logo: "MP", category: "Movies & TV", description: "Japanese animation studio known for Jujutsu Kaisen, Chainsaw Man, and Attack on Titan.", url: "https://www.mappa.co.jp", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 225, name: "Ufotable", logo: "UF", category: "Movies & TV", description: "Japanese animation studio celebrated for Demon Slayer and the Fate series.", url: "https://www.ufotable.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" } ); DEFAULT_BRANDS.push( { id: 226, name: "Game of Thrones", logo: "GT", category: "Movies & TV", description: "Epic fantasy drama series about noble families vying for control of the Iron Throne.", url: "https://www.hbo.com/game-of-thrones", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 227, name: "Better Call Saul", logo: "BC", category: "Movies & TV", description: "Critically acclaimed crime drama prequel following Jimmy McGill's transformation into Saul Goodman.", url: "https://www.amc.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 228, name: "The Sopranos", logo: "TS", category: "Movies & TV", description: "Landmark crime drama following New Jersey mob boss Tony Soprano and his two families.", url: "https://www.hbo.com/the-sopranos", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 229, name: "The Wire", logo: "TW", category: "Movies & TV", description: "Acclaimed crime drama exploring institutions, law enforcement, and life in Baltimore.", url: "https://www.hbo.com/the-wire", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 230, name: "Stranger Things", logo: "ST", category: "Movies & TV", description: "Sci-fi horror series set in 1980s Indiana revolving around supernatural mysteries.", url: "https://www.netflix.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 231, name: "The Last of Us", logo: "TL", category: "Movies & TV", description: "Post-apocalyptic drama series adapted from the acclaimed video game about survival and connection.", url: "https://www.hbo.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 232, name: "Chernobyl", logo: "CH", category: "Movies & TV", description: "Historical drama miniseries chronicling the 1986 nuclear disaster and its aftermath.", url: "https://www.hbo.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 233, name: "Dark", logo: "DK", category: "Movies & TV", description: "German sci-fi thriller series intertwining family secrets across multiple timelines.", url: "https://www.netflix.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 234, name: "True Detective", logo: "TD", category: "Movies & TV", description: "Anthology crime drama series following detectives investigating unsettling mysteries.", url: "https://www.hbo.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 235, name: "Fargo", logo: "FG", category: "Movies & TV", description: "Black comedy crime anthology series inspired by the Coen brothers' acclaimed film.", url: "https://www.fxnetworks.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 236, name: "Succession", logo: "SC", category: "Movies & TV", description: "Satirical drama series following the dysfunctional Roy family and their global media empire.", url: "https://www.hbo.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 237, name: "The Boys", logo: "TB", category: "Movies & TV", description: "Darkly satirical superhero series set in a world where powered idols abuse their fame.", url: "https://www.primevideo.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 238, name: "Severance", logo: "SV", category: "Movies & TV", description: "Psychological sci-fi thriller where employees surgically divide work and personal memories.", url: "https://tv.apple.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 239, name: "The Office", logo: "TO", category: "Movies & TV", description: "Beloved mockumentary sitcom depicting everyday life inside a Scranton paper company.", url: "https://www.peacocktv.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 240, name: "Friends", logo: "FR", category: "Movies & TV", description: "Iconic sitcom following six young friends navigating life, work, and love in New York City.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 241, name: "Sherlock", logo: "SK", category: "Movies & TV", description: "Modern British crime drama reimagining Sherlock Holmes and Dr. Watson in contemporary London.", url: "https://www.bbc.co.uk", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 242, name: "Peaky Blinders", logo: "PB", category: "Movies & TV", description: "British period crime drama following the ambitious Shelby gang in post-WWI Birmingham.", url: "https://www.bbc.co.uk", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 243, name: "Black Mirror", logo: "BM", category: "Movies & TV", description: "Sci-fi anthology series exploring the unintended consequences of modern technology.", url: "https://www.netflix.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 244, name: "The Crown", logo: "TC", category: "Movies & TV", description: "Historical drama series chronicling the reign of Queen Elizabeth II and the British monarchy.", url: "https://www.netflix.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 245, name: "House of the Dragon", logo: "HD", category: "Movies & TV", description: "Fantasy drama prequel depicting the rise and civil war of House Targaryen in Westeros.", url: "https://www.hbo.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 246, name: "One Piece", logo: "OP", category: "Movies & TV", description: "Long-running adventure anime following Monkey D. Luffy and his crew seeking the One Piece.", url: "https://www.crunchyroll.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 247, name: "Death Note", logo: "DN", category: "Movies & TV", description: "Psychological thriller anime about a student who discovers a supernatural notebook.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 248, name: "Fullmetal Alchemist: Brotherhood", logo: "FM", category: "Movies & TV", description: "Acclaimed fantasy anime following two brothers searching for the Philosopher's Stone.", url: "https://www.crunchyroll.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 249, name: "Naruto Shippuden", logo: "NS", category: "Movies & TV", description: "Action anime continuing Naruto Uzumaki's journey to protect his friends and become Hokage.", url: "https://www.crunchyroll.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 250, name: "Demon Slayer", logo: "DS", category: "Movies & TV", description: "Action fantasy anime about Tanjiro Kamado fighting demons to cure his sister Nezuko.", url: "https://www.crunchyroll.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 251, name: "Jujutsu Kaisen", logo: "JK", category: "Movies & TV", description: "Supernatural action anime following students battling cursed spirits with sorcery.", url: "https://www.crunchyroll.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 252, name: "Vinland Saga", logo: "VS", category: "Movies & TV", description: "Historical action anime following a young Viking warrior torn between revenge and peace.", url: "https://www.crunchyroll.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 253, name: "Arcane", logo: "AC", category: "Movies & TV", description: "Acclaimed animated series set in the League of Legends universe of Piltover and Zaun.", url: "https://www.netflix.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 254, name: "Squid Game", logo: "SG", category: "Movies & TV", description: "South Korean survival thriller series where contestants compete in deadly children's games.", url: "https://www.netflix.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 255, name: "Money Heist", logo: "MH", category: "Movies & TV", description: "Spanish heist crime drama centered on a mastermind known as the Professor and his crew.", url: "https://www.netflix.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" } ); DEFAULT_BRANDS.push( { id: 256, name: "The Godfather", logo: "GF", category: "Movies & TV", description: "Francis Ford Coppola's iconic crime saga following the Corleone Mafia family.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 257, name: "The Shawshank Redemption", logo: "SR", category: "Movies & TV", description: "Acclaimed drama about hope and friendship inside Shawshank State Penitentiary.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 258, name: "The Dark Knight", logo: "DK", category: "Movies & TV", description: "Christopher Nolan's acclaimed superhero crime thriller pitting Batman against the Joker.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 259, name: "Pulp Fiction", logo: "PF", category: "Movies & TV", description: "Quentin Tarantino's interconnected crime drama set in Los Angeles.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 260, name: "Fight Club", logo: "FC", category: "Movies & TV", description: "David Fincher's satirical thriller about identity, consumerism, and rebellion.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 261, name: "Forrest Gump", logo: "FG", category: "Movies & TV", description: "Heartwarming drama tracing an extraordinary life through decades of American history.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 262, name: "The Matrix", logo: "MX", category: "Movies & TV", description: "Groundbreaking sci-fi action film exploring simulated reality and human freedom.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 263, name: "Goodfellas", logo: "GD", category: "Movies & TV", description: "Martin Scorsese's biographical crime classic depicting the rise and fall of mobsters.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 264, name: "Se7en", logo: "S7", category: "Movies & TV", description: "Neo-noir thriller following two detectives hunting a serial killer inspired by seven sins.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 265, name: "The Silence of the Lambs", logo: "SL", category: "Movies & TV", description: "Psychological thriller about an FBI trainee consulting imprisoned Dr. Hannibal Lecter.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 266, name: "Saving Private Ryan", logo: "PR", category: "Movies & TV", description: "Steven Spielberg's landmark World War II drama set after the Normandy invasion.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 267, name: "Gladiator", logo: "GL", category: "Movies & TV", description: "Ridley Scott's epic historical drama about a betrayed Roman general seeking justice.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 268, name: "Schindler's List", logo: "SC", category: "Movies & TV", description: "Historical drama recounting Oskar Schindler's efforts to save lives during the Holocaust.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 269, name: "The Lord of the Rings: The Fellowship of the Ring", logo: "FR", category: "Movies & TV", description: "Epic fantasy adventure beginning Frodo Baggins' quest to destroy the One Ring.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 270, name: "The Lord of the Rings: The Return of the King", logo: "RK", category: "Movies & TV", description: "Oscar-sweeping fantasy finale concluding the battle for Middle-earth.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 271, name: "Star Wars: Episode V - The Empire Strikes Back", logo: "ES", category: "Movies & TV", description: "Acclaimed sci-fi sequel continuing the Galactic Civil War and Luke Skywalker's training.", url: "https://www.starwars.com", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 272, name: "Dune: Part Two", logo: "D2", category: "Movies & TV", description: "Denis Villeneuve's epic sci-fi sequel continuing Paul Atreides' journey on Arrakis.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 273, name: "Oppenheimer", logo: "OP", category: "Movies & TV", description: "Biographical thriller chronicling physicist J. Robert Oppenheimer and the Manhattan Project.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 274, name: "The Prestige", logo: "TP", category: "Movies & TV", description: "Mystery thriller depicting a bitter rivalry between two stage magicians in Victorian London.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 275, name: "Memento", logo: "MM", category: "Movies & TV", description: "Non-linear neo-noir thriller about a man with memory loss hunting his wife's killer.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 276, name: "Whiplash", logo: "WL", category: "Movies & TV", description: "Intense drama about an ambitious young jazz drummer and his demanding instructor.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 277, name: "Parasite", logo: "PS", category: "Movies & TV", description: "Bong Joon-ho's dark comedy thriller exploring class divide in modern Seoul.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 278, name: "Oldboy", logo: "OB", category: "Movies & TV", description: "Park Chan-wook's neo-noir action thriller about a man seeking answers after imprisonment.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 279, name: "City of God", logo: "CG", category: "Movies & TV", description: "Acclaimed Brazilian crime drama tracing decades of gang life in Rio de Janeiro.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 280, name: "Amélie", logo: "AM", category: "Movies & TV", description: "Whimsical French romantic comedy about a young Parisian waitress helping strangers.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 281, name: "Intouchables", logo: "IN", category: "Movies & TV", description: "Heartwarming French comedy-drama about an unlikely friendship in Paris.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 282, name: "Your Name", logo: "YN", category: "Movies & TV", description: "Makoto Shinkai's animated romantic fantasy about two teenagers connected across time.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 283, name: "Princess Mononoke", logo: "PM", category: "Movies & TV", description: "Hayao Miyazaki's epic animated fantasy exploring humanity's conflict with nature.", url: "https://www.ghibli.jp", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 284, name: "Akira", logo: "AK", category: "Movies & TV", description: "Influential Japanese cyberpunk anime film set in a dystopian Neo-Tokyo.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 285, name: "Spider-Man: Into the Spider-Verse", logo: "SV", category: "Movies & TV", description: "Groundbreaking animated superhero film introducing Miles Morales and the Spider-Verse.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 286, name: "Spider-Man: Across the Spider-Verse", logo: "AS", category: "Movies & TV", description: "Visually dazzling animated sequel expanding Miles Morales' multiverse adventure.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 287, name: "Blade Runner 2049", logo: "BR", category: "Movies & TV", description: "Visually stunning sci-fi sequel following a replicant blade runner uncovering a secret.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 288, name: "Mad Max: Fury Road", logo: "MM", category: "Movies & TV", description: "George Miller's high-octane post-apocalyptic action film set in the Wasteland.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 289, name: "The Departed", logo: "TD", category: "Movies & TV", description: "Martin Scorsese's Oscar-winning crime thriller about undercover moles in Boston.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" }, { id: 290, name: "Django Unchained", logo: "DU", category: "Movies & TV", description: "Quentin Tarantino's revisionist Western about a freed slave rescuing his wife.", url: "#", banner: "", visits: 0, listed_date: "2026-12-24", tier: "classic" } ); let brands = [...DEFAULT_BRANDS]; const AVAILABILITY_COUNTRY_NAMES = { ...Object.fromEntries(COUNTRY_LANGUAGES.map(c => [c.code, c.name])), jp: "Japan" }; const BRAND_AVAILABILITY = { "Supercell": "worldwide", "Grand Theft Auto V": "worldwide", "Red Dead Redemption 2": "worldwide", "Hollow Knight": "worldwide", "Hades": "worldwide", "Subnautica": "worldwide", "Minecraft": "worldwide", "The Last of Us Part II": "worldwide", "Portal 2": "worldwide", "Half-Life": "worldwide", "Clash of Clans": "worldwide", "Brawl Stars": "worldwide", "Nike": "worldwide", "Adidas": "worldwide", "A.P.C.": ["fr", "be", "ch", "gb", "de", "it", "es", "us", "ca", "jp", "au"], "Nintendo": "worldwide", "Muji": "worldwide", "Penguin Books": "worldwide", "COS": ["fr", "be", "ch", "gb", "de", "at", "it", "es", "pt", "us", "ca", "au", "jp"], "Arc'teryx": ["ca", "us", "gb", "fr", "de", "ch", "at", "jp", "au"], "Framework": ["us", "ca", "gb", "fr", "de", "at", "be", "it", "es", "au"], "Aesop": ["au", "us", "ca", "gb", "fr", "be", "ch", "de", "at", "it", "es", "jp", "br"], "Patagonia": "worldwide", "Salomon": "worldwide", "New Balance": "worldwide", "Acne Studios": ["fr", "gb", "de", "it", "es", "be", "ch", "us", "ca", "jp", "au"], "Uniqlo": "worldwide", "Carhartt WIP": ["fr", "be", "ch", "de", "at", "gb", "it", "es", "pt", "us", "ca", "jp", "au"], "Studio Nicholson": ["gb", "fr", "de", "it", "es", "us", "jp"], "PlayStation": "worldwide", "Valve": "worldwide", "Analogue": "worldwide", "Playdate": "worldwide", "Diptyque": ["fr", "be", "ch", "gb", "de", "it", "es", "us", "ca", "jp", "au", "sa"], "Hay": ["fr", "be", "ch", "de", "at", "gb", "it", "es", "us", "ca", "jp", "au"], "Snow Peak": ["jp", "us", "gb", "fr", "de", "au"], "Taschen": "worldwide", "Phaidon": "worldwide", "New Directions": ["us", "ca", "gb", "au"], "Teenage Engineering": "worldwide", "Nothing": ["gb", "fr", "de", "at", "it", "es", "pt", "be", "ch", "us", "ca", "jp", "au", "sa", "ma"], "Keychron": "worldwide", "Rockstar Games": "worldwide", "Team Cherry": "worldwide", "Jako": ["de", "fr", "be", "ch", "at", "es", "it", "gb"], "Bosch": "worldwide", "IKEA": "worldwide", "Marjane": ["ma"], "Nutella": "worldwide", "Ferrero": "worldwide", "Nestlé": "worldwide", "Nespresso": "worldwide", "Take-Two Interactive": "worldwide", "Sony": "worldwide", "Amer Sports": "worldwide", "H&M Group": "worldwide", "McDonald's": "worldwide", "Burger King": "worldwide", "Pepsi": "worldwide", "Coca-Cola": "worldwide", "Haribo": "worldwide", "McCain": "worldwide", "Wendy's": ["us", "ca", "gb", "jp", "au", "nz", "mx", "br"], "Dave's Hot Chicken": ["us", "ca", "gb", "ae", "sa"], "Taco Bell": ["us", "ca", "gb", "es", "au", "jp", "in", "br", "mx"], "Undertale": "worldwide", "Hollow Knight: Silksong": "worldwide", "Terraria": "worldwide", "Celeste": "worldwide", "Deltarune": "worldwide", "Fanta": "worldwide", "Sprite": "worldwide", "Orangina": "worldwide", "Subway Surfers": "worldwide", "KFC": "worldwide", "Chipotle": ["us", "ca", "gb", "fr", "de"], "Five Guys": ["us", "ca", "gb", "fr", "es", "de", "it", "ae", "sa"] }; function renderAvailability(brand, detailed = false) { const avail = BRAND_AVAILABILITY[brand?.name] || "worldwide"; const worldwideLabel = currentLang === "fr" ? "Tous les pays" : "Worldwide"; if (avail === "worldwide") { return `<div class="availability-badge" title="${escapeHtml(worldwideLabel)}"><svg class="availability-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg><span>${escapeHtml(worldwideLabel)}</span></div>`; } const codes = Array.isArray(avail) ? avail.filter(c => FLAGS[c]) : []; if (!codes.length) return ""; if (detailed) { const itemsHtml = codes.map(code => { const name = AVAILABILITY_COUNTRY_NAMES[code] || code.toUpperCase(); return `<span class="availability-country-item" title="${escapeHtml(name)}">${FLAGS[code]}<span>${escapeHtml(name)}</span></span>`; }).join(""); return `<div class="availability-badge"><div class="availability-flags">${itemsHtml}</div></div>`; } const maxCompact = 4; const visible = codes.slice(0, maxCompact); const extra = codes.length - visible.length; const flagsHtml = visible.map(code => { const name = AVAILABILITY_COUNTRY_NAMES[code] || code.toUpperCase(); return `<span class="availability-flag-wrap" title="${escapeHtml(name)}">${FLAGS[code]}</span>`; }).join(""); const moreHtml = extra > 0 ? `<span class="availability-more">+${extra}</span>` : ""; return `<div class="availability-badge"><div class="availability-flags">${flagsHtml}${moreHtml}</div></div>`; }

const TIER_MAPPINGS = {
    "Nike": "premium",
    "Adidas": "premium", "McDonald's": "premium", "Sony": "premium", "Take-Two Interactive": "premium",
    "Nintendo": "premium", "Coca-Cola": "premium", "IKEA": "premium", "Nestlé": "premium", "Rockstar Games": "premium", "Uniqlo": "premium",
    "Arc'teryx": "pro",
    "COS": "pro",
    "Penguin Books": "pro", "Minecraft": "pro", "Undertale": "pro", "Hollow Knight": "pro", "Subway Surfers": "pro", "Pepsi": "pro", "KFC": "pro", "Supercell": "pro",
    "A.P.C.": "classic",
    "Muji": "classic",
    "Aesop": "classic",
    "Framework": "classic"
};

function getBrandTier(brand) {
    if (brand?.tier && ["classic", "pro", "premium"].includes(brand.tier.toLowerCase())) {
        return brand.tier.toLowerCase();
    }
    return TIER_MAPPINGS[brand?.name] || "classic";
}

const BRAND_LOGO_FILES = {
    "Nike": "logos/nike_logo_gfm.png",
    "Adidas": "logos/adidas_logo_gfm.png",
    "Arc'teryx": "logos/arc_teryx_logo_gfm.png",
    "COS": "logos/cos_logo_gfm.png",
    "A.P.C.": "logos/apc_logo_gfm.png",
    "Nintendo": "logos/nintendo_logo_gfm.png",
    "Muji": "logos/muji_logo_gfm.png",
    "Aesop": "logos/aesop_logo_gfm.png",
    "Penguin Books": "logos/penguin_books_logo_gfm.png",
    "Framework": "logos/framework_logo_gfm.png",
    "Valve": "https://upload.wikimedia.org/wikipedia/commons/a/ab/Valve_logo.svg", "Rockstar Games": "logos/rockstar_logo_gfm.png"
};
function generateBrandBannerSvg(brand) {
    const rawName = (brand?.name || "BRAND").trim(); const key = rawName.toLowerCase();
    const safeName = rawName.toUpperCase().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    const len = rawName.length; const fontSize = len > 16 ? 42 : len > 12 ? 52 : len > 8 ? 64 : 76;
    const serifBrands = ["diptyque", "patagonia", "taschen", "phaidon", "new directions"];
    const geoBrands = ["salomon", "new balance", "acne studios", "uniqlo", "carhartt wip", "studio nicholson", "hay", "snow peak"];
    const techAccents = { playstation: "#0070d1", valve: "#e04f33", analogue: "#a3a3a3", playdate: "#ffc700", "teenage engineering": "#ff5500", nothing: "#d71921", keychron: "#ff6a00" };
    let svg = "";
    if (serifBrands.includes(key)) { svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="280" viewBox="0 0 900 280"><rect width="900" height="280" fill="#f7f4ee"/><line x1="120" y1="68" x2="780" y2="68" stroke="#d6cfc2" stroke-width="1"/><line x1="120" y1="212" x2="780" y2="212" stroke="#d6cfc2" stroke-width="1"/><text x="450" y="146" text-anchor="middle" dominant-baseline="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${fontSize}" font-weight="500" letter-spacing="10" fill="#1c1917">${safeName}</text></svg>`; }
    else if (geoBrands.includes(key)) { svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="280" viewBox="0 0 900 280"><rect width="900" height="280" fill="#f3f4f6"/><rect x="36" y="36" width="828" height="208" fill="none" stroke="#e5e7eb" stroke-width="2"/><text x="450" y="146" text-anchor="middle" dominant-baseline="middle" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${fontSize}" font-weight="800" letter-spacing="13" fill="#111827">${safeName}</text></svg>`; }
    else if (techAccents[key]) { const accent = techAccents[key]; svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="280" viewBox="0 0 900 280"><rect width="900" height="280" fill="#0d1017"/><rect x="0" y="0" width="900" height="4" fill="${accent}" opacity="0.85"/><rect x="32" y="32" width="836" height="216" rx="12" fill="none" stroke="${accent}" stroke-opacity="0.25" stroke-width="1.5"/><circle cx="76" cy="140" r="6" fill="${accent}" opacity="0.9"/><text x="458" y="146" text-anchor="middle" dominant-baseline="middle" font-family="'SF Mono', Consolas, 'Courier New', monospace" font-size="${fontSize}" font-weight="700" letter-spacing="8" fill="#f8fafc">${safeName}</text></svg>`; }
    else { svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="280" viewBox="0 0 900 280"><rect width="900" height="280" fill="#f4f4f5"/><text x="450" y="146" text-anchor="middle" dominant-baseline="middle" font-family="'Helvetica Neue', Arial, sans-serif" font-size="${fontSize}" font-weight="700" letter-spacing="8" fill="#27272a">${safeName}</text></svg>`; }
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
const wm = f => "https://commons.wikimedia.org/wiki/" + "Special:FilePath/" + f;
const BRAND_BANNER_URLS = { "The Godfather": wm("The_Godfather_movie_horizontal_logo.png"), "The Matrix": wm("The-matrix-logo.svg"), "Pulp Fiction": wm("Pulp_Fiction_Logo.svg"), "Fight Club": wm("Fight_Club_logo1.png"), "Forrest Gump": wm("Forrestgump-logo.svg"), "Gladiator": wm("Gladiator_logo.svg"), "Squid Game": wm("Squid_Game_2021_vector_logo_english.svg"), "Better Call Saul": wm("Better_Call_Saul_-_Logo_2.svg"), "Demon Slayer": wm("Demon_Slayer_logo.svg"), "Death Note": wm("Death_Note_(orange)_logo.svg"), "Jujutsu Kaisen": wm("Jujutsu_Kaisen_(Japanese)_logo.svg"), "Columbia Pictures": wm("Columbia_Pictures.svg"), "Paramount Pictures": wm("Paramount_Pictures_Corporation_logo.svg"), "Blumhouse Productions": wm("Blumhouse_Productions_logo.svg"), "The Sopranos": wm("The_Sopranos_promotional_logo.svg"), "The Wire": wm("The_Wire_logo.svg"), "Stranger Things": wm("Stranger_Things.png"), "The Last of Us": wm("The_Last_of_Us_logo.svg"), "Chernobyl": wm("Chernobyl_logo.svg"), "Dark": wm("Dark_TV_Series_Logo.svg"), "True Detective": wm("True_Detective_logo.png"), "Fargo": wm("Fargo_(TV_logo).png"), "Succession": wm("Succession_(TV_series)_logo.svg"), "The Boys": wm("The_Boys_TV_series_logo.svg"), "Severance": wm("Severance_logo.svg"), "The Office": wm("The_Office_US_logo.svg"), "Friends": wm("Friends_logo.svg"), "Sherlock": wm("Sherlock_Logo.svg"), "Peaky Blinders": wm("Peaky_Blinders_logo.png"), "Black Mirror": wm("Black_Mirror_(British_TV_series)_logo.svg"), "Apple TV+": wm("Apple_TV_Plus_Logo.svg"), "Hulu": wm("Hulu_logo_(2007).svg"), "Paramount+": wm("Paramount_Plus.svg"), "Lionsgate": wm("Lionsgate_Studios_logo.svg"), "Lucasfilm": wm("Lucasfilm_logo.svg"), "Marvel Studios": wm("Marvel_Studios_2016_logo.svg"), "MAPPA": wm("MAPPA_Logo.svg"), "Ufotable": wm("Ufotable_Animaci%C3%B3n.png"), "Game of Thrones": wm("Game_of_Thrones_2011_logo.svg"), "One Piece": wm("One_piece_logo.svg"), "Star Wars: Episode V - The Empire Strikes Back": wm("Star_Wars_Logo.svg"), "Netflix": wm("Netflix_2015_logo.svg"), "Disney+": wm("Disney%2B_logo.svg"), "HBO": wm("HBO_logo.svg"), "Prime Video": wm("Amazon_Prime_Video_logo.svg"), "Crunchyroll": wm("Crunchyroll_Logo.svg"), "A24": wm("A24_logo.svg"), "Pixar": wm("Pixar_logo.svg"), "Studio Ghibli": wm("Studio_Ghibli.svg"), "Warner Bros.": wm("Warner_Bros._logo_2023.svg"), "Universal Pictures": wm("Universal-Pictures-Logo.svg"), "Breaking Bad": wm("Breaking_Bad_logo.svg"), "Attack on Titan": wm("Attack_on_Titan_(international_anglophone)_logo.svg"), "Inception": wm("Inception-wordmark.svg"), "Interstellar": wm("Interstellar_film_logo.png"), "Spirited Away": wm("Spirited_Away_english_vector_logo.svg"),"CD Projekt Red": wm("Cdprojectred-logo.svg"), "HarperCollins": wm("HarperCollins_logo_cropped.png"), "VIZ Media": wm("Viz_Media_logo.png"), "O'Reilly Media": wm("O_Reilly_Media_logo.svg"), "Assouline": wm("AssoulineLogo.jpg"), "Monster Energy": wm("Logo_Monster_Energy.webp"), "Stardew Valley": wm("Stardew_Valley_Logo.jpg"), "Cuphead": wm("Cuphead_promo_logo_ddwtd.png"), "Dead Cells": wm("Dead_Cells_logo.jpg"), "Baldur's Gate 3": wm("Baldurs_Gate_stacked_logo_circa_Enhanced_Edition.png"), "The Body Shop": wm("The-Body-Shop-Logo.svg"), "On": wm("On-cloud-logo-white-background.svg"), "Genshin Impact": wm("Genshin_Impact_wordmark.svg"), "Le Creuset": wm("Le_Creuset_Logo.png"), "Hydro Flask": wm("Hydro-Flask-Logo.png"), "Supercell":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Supercell-logo.svg/330px-Supercell-logo.svg.png","Grand Theft Auto V":"https://1000logos.net/wp-content/uploads/2020/09/Grand-Theft-Auto-V-logo-tumb.jpg","Red Dead Redemption 2":"https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Red_Dead_Redemption_2_Logo.png/960px-Red_Dead_Redemption_2_Logo.png","Hollow Knight":"https://upload.wikimedia.org/wikipedia/commons/f/f2/Hollow_Knight_Textlogo.png","Hades":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Hades_logo_black.svg/960px-Hades_logo_black.svg.png","Subnautica":"https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Subnautica_logo.png/960px-Subnautica_logo.png","Minecraft":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Minecraft_Logo-en.svg/960px-Minecraft_Logo-en.svg.png","The Last of Us Part II":"https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/The_Last_of_Us_Part_II_logo.svg/960px-The_Last_of_Us_Part_II_logo.svg.png","Portal 2":"https://upload.wikimedia.org/wikipedia/commons/1/12/Portal_2_Official_Logo.png","Half-Life":"https://upload.wikimedia.org/wikipedia/commons/1/1d/Half-life-logo.png","Clash of Clans":"https://upload.wikimedia.org/wikipedia/fr/5/59/Clash_of_Clans_Logo.png","Brawl Stars":"https://1000logos.net/wp-content/uploads/2026/12/Brawl-Stars-Logo-upd.png","Patagonia":"https://upload.wikimedia.org/wikipedia/commons/2/2a/Patagonia_%28Unternehmen%29_logo.svg","Salomon":"https://upload.wikimedia.org/wikipedia/commons/9/9b/Salomon_logo_2022.svg","New Balance":"https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/New_Balance_logo.svg/330px-New_Balance_logo.svg.png","Acne Studios":"https://upload.wikimedia.org/wikipedia/commons/d/d4/Acne_Studios_Logo.svg","Uniqlo":"https://upload.wikimedia.org/wikipedia/commons/9/92/UNIQLO_logo.svg","Carhartt WIP":"https://upload.wikimedia.org/wikipedia/commons/c/ca/Carhartt_%28logo%29.svg","Studio Nicholson":"https://iconlogovector.com/uploads/images/2025/03/sm-67ccea39696b2-Studio-Nicholson.webp","PlayStation":"https://upload.wikimedia.org/wikipedia/commons/4/4e/Playstation_logo_colour.svg","Valve":"https://upload.wikimedia.org/wikipedia/commons/a/ab/Valve_logo.svg","Analogue":"https://upload.wikimedia.org/wikipedia/commons/3/3f/Analogue_2017_Logo.svg","Playdate":"https://upload.wikimedia.org/wikipedia/commons/8/89/Playdate_Logo.svg","Diptyque":"https://images.seeklogo.com/logo-png/32/1/diptyque-logo-png_seeklogo-320785.png","Hay":"https://media.architonic.com/m-on/3100737/logo/hay_logo_15eea267.png","Snow Peak":"https://upload.wikimedia.org/wikipedia/commons/1/14/Snow_Peak_logo.svg","Taschen":"https://upload.wikimedia.org/wikipedia/commons/8/89/Taschen_Logo.svg","Phaidon":"https://upload.wikimedia.org/wikipedia/commons/7/71/Phaidon_Press_logo.jpg","New Directions":"https://ndpublishing.myshopify.com/cdn/shop/files/logo-ndbooks-large.png?v=1770753393&width=600","Teenage Engineering":"https://upload.wikimedia.org/wikipedia/en/9/99/Teenage_Engineering_logo.png","Nothing":"https://upload.wikimedia.org/wikipedia/commons/3/30/Nothing.svg","Keychron":"https://upload.wikimedia.org/wikipedia/commons/6/69/Keychron_logo.svg","Rockstar Games":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Rockstar_Games_Logo.svg/960px-Rockstar_Games_Logo.svg.png","Team Cherry":"https://upload.wikimedia.org/wikipedia/commons/0/0e/Team_Cherry_Logo.png","Jako":"https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Jako_logo.svg/960px-Jako_logo.svg.png","Bosch":"https://upload.wikimedia.org/wikipedia/commons/c/c3/Bosch_logo.png","IKEA":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Ikea_logo.svg/330px-Ikea_logo.svg.png","Marjane":"https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Marjane_Holding_Logo.svg/1280px-Marjane_Holding_Logo.svg.png","Nutella":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Nutella_logo.svg/500px-Nutella_logo.svg.png","Ferrero":"https://upload.wikimedia.org/wikipedia/en/thumb/b/b9/Ferrero_logo.svg/500px-Ferrero_logo.svg.png","Nestlé":"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Nestl%C3%A9_textlogo.svg/330px-Nestl%C3%A9_textlogo.svg.png","Nespresso":"https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Nespresso_logo_%28monogram_%2B_wordmark%29.svg/960px-Nespresso_logo_%28monogram_%2B_wordmark%29.svg.png","Take-Two Interactive":"https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Take-Two_Interactive_Logo.svg/500px-Take-Two_Interactive_Logo.svg.png","Sony":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Sony_logo.svg/3840px-Sony_logo.svg.png","Amer Sports":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Amer_Sports_Logo.svg/500px-Amer_Sports_Logo.svg.png","H&M Group":"https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/H%26M-Logo.svg/960px-H%26M-Logo.svg.png","McDonald's":"https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/McDonald%27s_Golden_Arches.svg/330px-McDonald%27s_Golden_Arches.svg.png","Burger King":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Burger_King_2020.svg/960px-Burger_King_2020.svg.png","Wendy's":"https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Wendy%27s_logo_2012.svg/960px-Wendy%27s_logo_2012.svg.png","Dave's Hot Chicken":"https://1000logos.net/wp-content/uploads/2025/08/Daves-Hot-Chicken-Logo.png","Taco Bell":"https://1000logos.net/wp-content/uploads/2017/06/Taco-Bell-Logo.png","Pepsi":"https://upload.wikimedia.org/wikipedia/commons/4/4f/Pepsi_logo_2023.png","Coca-Cola":"https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Coca-Cola_logo.svg/960px-Coca-Cola_logo.svg.png","Haribo":"https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/HARIBO_Logo.svg/960px-HARIBO_Logo.svg.png","McCain":"https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/McCain-Logo.svg/960px-McCain-Logo.svg.png","Undertale":"https:\x2f\x2f1000logos.net/wp-content/uploads/2022/09/Undertale-Logo.png","Hollow Knight: Silksong":"https:\x2f\x2fthumb.wikimedia.org/wikipedia/commons/thumb/0/08/Hollow_Knight_Silksong_Logo.svg/960px-Hollow_Knight_Silksong_Logo.svg.png","Terraria":"https:\x2f\x2f1000logos.net/wp-content/uploads/2021/08/Terraria-Logo.png","Celeste":"https:\x2f\x2fthumb.wikimedia.org/wikipedia/commons/thumb/5/54/Celeste_logo_lettering_mono.svg/960px-Celeste_logo_lettering_mono.svg.png","Deltarune":"https:\x2f\x2fthumb.wikimedia.org/wikipedia/commons/thumb/6/65/Deltarune_logo_black.svg/960px-Deltarune_logo_black.svg.png","Fanta":"https:\x2f\x2fthumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Fanta_2023.svg/960px-Fanta_2023.svg.png","Sprite":"https:\x2f\x2fthumb.wikimedia.org/wikipedia/commons/thumb/2/26/Sprite_2026.svg/960px-Sprite_2026.svg.png","Orangina":"https:\x2f\x2fupload.wikimedia.org/wikipedia/fr/2/28/Logo_Orangina.png","Subway Surfers":"https:\x2f\x2fupload.wikimedia.org/wikipedia/fr/0/0d/589a3bf75aa6293a4aac489f.png","KFC":"https:\x2f\x2fthumb.wikimedia.org/wikipedia/commons/thumb/2/26/KFC_Logo_2026.svg/960px-KFC_Logo_2026.svg.png", "Puma": wm("Puma-logo-(text).svg"), "Under Armour": wm("Under_armour_logo.svg"), "Reebok": wm("Reebok_2019_logo.svg"), "Asics": wm("Asics_Logo.svg"), "Vans": wm("Vans_(brand)_logo.svg"), "Converse": wm("Converse_logo.svg"), "The North Face": wm("TheNorthFace_logo.svg"), "Columbia": wm("Columbia_Sportswear_Co_logo.svg"), "Decathlon": wm("Decathlon_-_logo_(France,_2024).svg"), "Zara": wm("Zara_Logo.svg"), "Mango": wm("Logo_of_Mango_(new).svg"), "Bershka": wm("Bershka_logo_2023.svg"), "Pull&Bear": wm("Pull%26Bear_logo.svg"), "Stradivarius": wm("Stradivarius_logo_2017.svg"), "Massimo Dutti": wm("Massimo_Dutti_logo.svg"), "Levi's": wm("Levi%27s_logo.svg"), "Tommy Hilfiger": wm("Tommy_Hilfiger_logo.svg"), "Balenciaga": wm("Balenciaga_Logo.svg"), "Prada": wm("Prada-Logo.svg"), "Xbox": wm("Xbox_Logo.svg"), "Ubisoft": wm("Ubisoft_logo.svg"), "Roblox": wm("Roblox_Logo_2022.svg"), "Dyson": wm("Dyson_logo.svg"), "Philips": wm("Philips_logo_new.svg"), "Carrefour": wm("Carrefour_logo_1972.svg"), "Simon & Schuster": wm("Simon_%26_Schuster_logo.svg"), "Apple": wm("Apple_logo_black.svg"), "Samsung": wm("Samsung_logo.svg"), "Google": wm("Google_2015_logo.svg"), "Microsoft": wm("Microsoft_logo_(2012).svg"), "Dell": wm("Dell_Logo.svg"), "Asus": wm("ASUS_Logo.svg"), "Logitech": wm("Logitech_logo.svg"), "Bose": wm("Bose_logo.svg"), "Canon": wm("Canon_wordmark.svg"), "Starbucks": wm("Starbucks-wordmark-green.svg"), "Pizza Hut": wm("Pizza_Hut_2025.svg"), "Popeyes": wm("Popeyes_logo.svg"), "Five Guys": wm("Five_Guys_logo.svg"), "Schweppes": wm("Schweppes_wordmark.svg"), "Lipton": wm("Lipton_logo_(2014-2026).svg"), "Oreo": wm("Vector_Oreo.svg"), "Lululemon": wm("Lululemon_Athletica_logo.svg"), "Yonex": wm("Yonex_swiss_03.svg"), "Supreme": wm("Supreme_Logo.svg"), "Lacoste": wm("Lacoste_wordmark_2011.svg"), "Stüssy": wm("Stussy-1.svg"), "Capcom": wm("Capcom_logo.svg"), "Electronic Arts": wm("Electronic-Arts-Logo.svg"), "Elden Ring": wm("Elden_Ring_-_Title.png"), "Samsonite": wm("Samsonite_Logo.svg"), "Yeti": wm("YETI_Holdings_logo.svg"), "Lush": wm("Lush_logo.svg"), "Rimowa": wm("RIMOWA_Monogram.svg"), "Sennheiser": wm("Sennheiser-Logo.svg"), "Lenovo": wm("Lenovo_logo_2015.svg"), "HP": wm("HP_logo_2012.svg"), "Subway": wm("Subway_2016_logo.svg"), "Domino's": wm("Dominos_pizza_logo.svg"), "Lindt": wm("Lindt_sprungli_textlogo.png"), "Moleskine": wm("Logo_Moleskine.svg"), "Wilson": wm("Wilson-logo.svg"), "Calvin Klein": wm("Calvin_klein_logo.svg"), "Ralph Lauren": wm("Ralph_Lauren_logo.svg"), "Square Enix": wm("Square_Enix_logo.svg"), "FromSoftware": wm("Fromsoftware_logo.svg"), "Cyberpunk 2077": wm("Cyberpunk_2077_logo.svg"), "Zara Home": wm("Zara_Home_logo_2023.svg"), "Sephora": wm("Sephora_logo.svg"), "Braun": wm("Braun_Logo.svg"), "DJI": wm("DJI_Innovations_logo.svg"), "Razer": wm("Razer_wordmark.svg"), "Bloomsbury": wm("Bloomsbury_wordmark.svg"), "Scholastic": wm("Logo_Scholastic.svg"), "Shueisha": wm("Shueisha_Logo.svg"), "Hachette": wm("Hachette_Books_logo.svg"), "Red Bull": wm("Logo_of_Red_bull.svg"), "Pringles": wm("Pringles_logo.png"), "Macmillan": wm("Macmillan_Publishers_logo.svg"), "Gallimard": wm("%C3%89ditions_Gallimard.png"), "Kodansha": wm("K%C5%8Ddansha_logo.svg")}; const BRAND_ORIGINS = { "Netflix": { code: "us", label: "United States" }, "Disney+": { code: "us", label: "United States" }, "HBO": { code: "us", label: "United States" }, "Prime Video": { code: "us", label: "United States" }, "Crunchyroll": { code: "us", label: "United States" }, "A24": { code: "us", label: "United States" }, "Pixar": { code: "us", label: "United States" }, "Studio Ghibli": { code: "jp", label: "Japan" }, "Warner Bros.": { code: "us", label: "United States" }, "Universal Pictures": { code: "us", label: "United States" }, "Breaking Bad": { code: "us", label: "United States" }, "Attack on Titan": { code: "jp", label: "Japan" }, "Inception": { code: "us", label: "United States" }, "Interstellar": { code: "us", label: "United States" }, "Spirited Away": { code: "jp", label: "Japan" }, "Penguin Books": { code: "gb", label: "United Kingdom" }, "Framework": { code: "us", label: "United States" }, "Red Dead Redemption 2": { code: "us", label: "United States" }, "Hoka": { code: "fr", label: "France" }, "Elden Ring": { code: "jp", label: "Japan" }, "Roblox": { code: "us", label: "United States" }, "Dyson": { code: "gb", label: "United Kingdom" }, "Macmillan": { code: "gb", label: "United Kingdom" }, "Nike": { code: "us", label: "United States" }, "Patagonia": { code: "us", label: "United States" }, "New Balance": { code: "us", label: "United States" }, "McDonald's": { code: "us", label: "United States" }, "Burger King": { code: "us", label: "United States" }, "Wendy's": { code: "us", label: "United States" }, "Dave's Hot Chicken": { code: "us", label: "United States" }, "Taco Bell": { code: "us", label: "United States" }, "Pepsi": { code: "us", label: "United States" }, "Coca-Cola": { code: "us", label: "United States" }, "KFC": { code: "us", label: "United States" }, "Sprite": { code: "us", label: "United States" }, "Rockstar Games": { code: "us", label: "United States" }, "Take-Two Interactive": { code: "us", label: "United States" }, "Valve": { code: "us", label: "United States" }, "Analogue": { code: "us", label: "United States" }, "Playdate": { code: "us", label: "United States" }, "Subnautica": { code: "us", label: "United States" }, "Portal 2": { code: "us", label: "United States" }, "Half-Life": { code: "us", label: "United States" }, "Undertale": { code: "us", label: "United States" }, "Terraria": { code: "us", label: "United States" }, "Deltarune": { code: "us", label: "United States" }, "Hades": { code: "us", label: "United States" }, "The Last of Us Part II": { code: "us", label: "United States" }, "Stardew Valley": { code: "us", label: "United States" }, "Under Armour": { code: "us", label: "United States" }, "Vans": { code: "us", label: "United States" }, "Converse": { code: "us", label: "United States" }, "The North Face": { code: "us", label: "United States" }, "Columbia": { code: "us", label: "United States" }, "Wilson": { code: "us", label: "United States" }, "Ralph Lauren": { code: "us", label: "United States" }, "Tommy Hilfiger": { code: "us", label: "United States" }, "Calvin Klein": { code: "us", label: "United States" }, "Supreme": { code: "us", label: "United States" }, "Stüssy": { code: "us", label: "United States" }, "Xbox": { code: "us", label: "United States" }, "Electronic Arts": { code: "us", label: "United States" }, "Stanley": { code: "us", label: "United States" }, "Yeti": { code: "us", label: "United States" }, "Hydro Flask": { code: "us", label: "United States" }, "Samsonite": { code: "us", label: "United States" }, "HarperCollins": { code: "us", label: "United States" }, "Simon & Schuster": { code: "us", label: "United States" }, "Scholastic": { code: "us", label: "United States" }, "O'Reilly Media": { code: "us", label: "United States" }, "New Directions": { code: "us", label: "United States" }, "Apple": { code: "us", label: "United States" }, "Google": { code: "us", label: "United States" }, "Microsoft": { code: "us", label: "United States" }, "Dell": { code: "us", label: "United States" }, "HP": { code: "us", label: "United States" }, "Logitech": { code: "us", label: "United States" }, "Razer": { code: "us", label: "United States" }, "Bose": { code: "us", label: "United States" }, "Starbucks": { code: "us", label: "United States" }, "Subway": { code: "us", label: "United States" }, "Domino's": { code: "us", label: "United States" }, "Pizza Hut": { code: "us", label: "United States" }, "Popeyes": { code: "us", label: "United States" }, "Chipotle": { code: "us", label: "United States" }, "Five Guys": { code: "us", label: "United States" }, "Monster Energy": { code: "us", label: "United States" }, "Oreo": { code: "us", label: "United States" }, "Pringles": { code: "us", label: "United States" }, "Carhartt WIP": { code: "us", label: "United States" }, "Levi's": { code: "us", label: "United States" }, "Salomon": { code: "fr", label: "France" }, "A.P.C.": { code: "fr", label: "France" }, "Diptyque": { code: "fr", label: "France" }, "Ubisoft": { code: "fr", label: "France" }, "Le Creuset": { code: "fr", label: "France" }, "Sephora": { code: "fr", label: "France" }, "Hachette": { code: "fr", label: "France" }, "Gallimard": { code: "fr", label: "France" }, "Orangina": { code: "fr", label: "France" }, "Decathlon": { code: "fr", label: "France" }, "Lacoste": { code: "fr", label: "France" }, "Carrefour": { code: "fr", label: "France" }, "Dead Cells": { code: "fr", label: "France" }, "Assouline": { code: "fr", label: "France" }, "Uniqlo": { code: "jp", label: "Japan" }, "Muji": { code: "jp", label: "Japan" }, "Snow Peak": { code: "jp", label: "Japan" }, "Sony": { code: "jp", label: "Japan" }, "PlayStation": { code: "jp", label: "Japan" }, "Nintendo": { code: "jp", label: "Japan" }, "Capcom": { code: "jp", label: "Japan" }, "Square Enix": { code: "jp", label: "Japan" }, "FromSoftware": { code: "jp", label: "Japan" }, "Asics": { code: "jp", label: "Japan" }, "Yonex": { code: "jp", label: "Japan" }, "Kodansha": { code: "jp", label: "Japan" }, "Shueisha": { code: "jp", label: "Japan" }, "VIZ Media": { code: "jp", label: "Japan" }, "Canon": { code: "jp", label: "Japan" }, "Adidas": { code: "de", label: "Germany" }, "Puma": { code: "de", label: "Germany" }, "Jako": { code: "de", label: "Germany" }, "Bosch": { code: "de", label: "Germany" }, "Haribo": { code: "de", label: "Germany" }, "Braun": { code: "de", label: "Germany" }, "Rimowa": { code: "de", label: "Germany" }, "Sennheiser": { code: "de", label: "Germany" }, "Fanta": { code: "de", label: "Germany" }, "Leuchtturm1917": { code: "de", label: "Germany" }, "Taschen": { code: "de", label: "Germany" }, "Acne Studios": { code: "se", label: "Sweden" }, "H&M Group": { code: "se", label: "Sweden" }, "COS": { code: "se", label: "Sweden" }, "IKEA": { code: "se", label: "Sweden" }, "Minecraft": { code: "se", label: "Sweden" }, "Teenage Engineering": { code: "se", label: "Sweden" }, "Studio Nicholson": { code: "gb", label: "United Kingdom" }, "Reebok": { code: "gb", label: "United Kingdom" }, "The Body Shop": { code: "gb", label: "United Kingdom" }, "Lush": { code: "gb", label: "United Kingdom" }, "Bloomsbury": { code: "gb", label: "United Kingdom" }, "Nothing": { code: "gb", label: "United Kingdom" }, "Lipton": { code: "gb", label: "United Kingdom" }, "Grand Theft Auto V": { code: "gb", label: "United Kingdom" }, "Phaidon": { code: "gb", label: "United Kingdom" }, "Nestlé": { code: "ch", label: "Switzerland" }, "Nespresso": { code: "ch", label: "Switzerland" }, "On": { code: "ch", label: "Switzerland" }, "Lindt": { code: "ch", label: "Switzerland" }, "Schweppes": { code: "ch", label: "Switzerland" }, "Ferrero": { code: "it", label: "Italy" }, "Nutella": { code: "it", label: "Italy" }, "Prada": { code: "it", label: "Italy" }, "Moleskine": { code: "it", label: "Italy" }, "Zara": { code: "es", label: "Spain" }, "Mango": { code: "es", label: "Spain" }, "Bershka": { code: "es", label: "Spain" }, "Pull&Bear": { code: "es", label: "Spain" }, "Stradivarius": { code: "es", label: "Spain" }, "Massimo Dutti": { code: "es", label: "Spain" }, "Zara Home": { code: "es", label: "Spain" }, "Balenciaga": { code: "es", label: "Spain" }, "Supercell": { code: "fi", label: "Finland" }, "Clash of Clans": { code: "fi", label: "Finland" }, "Brawl Stars": { code: "fi", label: "Finland" }, "Amer Sports": { code: "fi", label: "Finland" }, "Marjane": { code: "ma", label: "Morocco" }, "Arc'teryx": { code: "ca", label: "Canada" }, "Lululemon": { code: "ca", label: "Canada" }, "Celeste": { code: "ca", label: "Canada" }, "McCain": { code: "ca", label: "Canada" }, "Cuphead": { code: "ca", label: "Canada" }, "Team Cherry": { code: "au", label: "Australia" }, "Hollow Knight": { code: "au", label: "Australia" }, "Hollow Knight: Silksong": { code: "au", label: "Australia" }, "Aesop": { code: "au", label: "Australia" }, "Hay": { code: "dk", label: "Denmark" }, "Subway Surfers": { code: "dk", label: "Denmark" }, "Philips": { code: "nl", label: "Netherlands" }, "Samsung": { code: "kr", label: "South Korea" }, "Lenovo": { code: "cn", label: "China" }, "Genshin Impact": { code: "cn", label: "China" }, "DJI": { code: "cn", label: "China" }, "Asus": { code: "tw", label: "Taiwan" }, "CD Projekt Red": { code: "pl", label: "Poland" }, "Cyberpunk 2077": { code: "pl", label: "Poland" }, "Baldur's Gate 3": { code: "be", label: "Belgium" }, "Red Bull": { code: "at", label: "Austria" }, "Keychron": { code: "hk", label: "Hong Kong" }, "Apple TV+": { code: "us", label: "United States" }, "Hulu": { code: "us", label: "United States" }, "Paramount+": { code: "us", label: "United States" }, "Peacock": { code: "us", label: "United States" }, "Mubi": { code: "gb", label: "United Kingdom" }, "Shudder": { code: "us", label: "United States" }, "Tubi": { code: "us", label: "United States" }, "Pluto TV": { code: "us", label: "United States" }, "Rakuten TV": { code: "jp", label: "Japan" }, "Canal+": { code: "fr", label: "France" }, "Arte": { code: "fr", label: "France" }, "BBC iPlayer": { code: "gb", label: "United Kingdom" }, "BritBox": { code: "gb", label: "United Kingdom" }, "Criterion Channel": { code: "us", label: "United States" }, "Shahid": { code: "ae", label: "United Arab Emirates" }, "Sony Pictures": { code: "us", label: "United States" }, "Columbia Pictures": { code: "us", label: "United States" }, "Paramount Pictures": { code: "us", label: "United States" }, "20th Century Studios": { code: "us", label: "United States" }, "Walt Disney Animation Studios": { code: "us", label: "United States" }, "DreamWorks Animation": { code: "us", label: "United States" }, "Illumination": { code: "us", label: "United States" }, "Lionsgate": { code: "us", label: "United States" }, "Metro-Goldwyn-Mayer": { code: "us", label: "United States" }, "New Line Cinema": { code: "us", label: "United States" }, "Lucasfilm": { code: "us", label: "United States" }, "Marvel Studios": { code: "us", label: "United States" }, "DC Studios": { code: "us", label: "United States" }, "Searchlight Pictures": { code: "us", label: "United States" }, "Focus Features": { code: "us", label: "United States" }, "Neon": { code: "us", label: "United States" }, "Blumhouse Productions": { code: "us", label: "United States" }, "Toei Animation": { code: "jp", label: "Japan" }, "MAPPA": { code: "jp", label: "Japan" }, "Ufotable": { code: "jp", label: "Japan" }, "Game of Thrones": { code: "us", label: "United States" }, "Better Call Saul": { code: "us", label: "United States" }, "The Sopranos": { code: "us", label: "United States" }, "The Wire": { code: "us", label: "United States" }, "Stranger Things": { code: "us", label: "United States" }, "The Last of Us": { code: "us", label: "United States" }, "Chernobyl": { code: "us", label: "United States" }, "Dark": { code: "de", label: "Germany" }, "True Detective": { code: "us", label: "United States" }, "Fargo": { code: "us", label: "United States" }, "Succession": { code: "us", label: "United States" }, "The Boys": { code: "us", label: "United States" }, "Severance": { code: "us", label: "United States" }, "The Office": { code: "us", label: "United States" }, "Friends": { code: "us", label: "United States" }, "Sherlock": { code: "gb", label: "United Kingdom" }, "Peaky Blinders": { code: "gb", label: "United Kingdom" }, "Black Mirror": { code: "gb", label: "United Kingdom" }, "The Crown": { code: "gb", label: "United Kingdom" }, "House of the Dragon": { code: "us", label: "United States" }, "One Piece": { code: "jp", label: "Japan" }, "Death Note": { code: "jp", label: "Japan" }, "Fullmetal Alchemist: Brotherhood": { code: "jp", label: "Japan" }, "Naruto Shippuden": { code: "jp", label: "Japan" }, "Demon Slayer": { code: "jp", label: "Japan" }, "Jujutsu Kaisen": { code: "jp", label: "Japan" }, "Vinland Saga": { code: "jp", label: "Japan" }, "Arcane": { code: "fr", label: "France" }, "Squid Game": { code: "kr", label: "South Korea" }, "Money Heist": { code: "es", label: "Spain" }, "The Godfather": { code: "us", label: "United States" }, "The Shawshank Redemption": { code: "us", label: "United States" }, "The Dark Knight": { code: "us", label: "United States" }, "Pulp Fiction": { code: "us", label: "United States" }, "Fight Club": { code: "us", label: "United States" }, "Forrest Gump": { code: "us", label: "United States" }, "The Matrix": { code: "us", label: "United States" }, "Goodfellas": { code: "us", label: "United States" }, "Se7en": { code: "us", label: "United States" }, "The Silence of the Lambs": { code: "us", label: "United States" }, "Saving Private Ryan": { code: "us", label: "United States" }, "Gladiator": { code: "us", label: "United States" }, "Schindler's List": { code: "us", label: "United States" }, "The Lord of the Rings: The Fellowship of the Ring": { code: "nz", label: "New Zealand" }, "The Lord of the Rings: The Return of the King": { code: "nz", label: "New Zealand" }, "Star Wars: Episode V - The Empire Strikes Back": { code: "us", label: "United States" }, "Dune: Part Two": { code: "us", label: "United States" }, "Oppenheimer": { code: "us", label: "United States" }, "The Prestige": { code: "gb", label: "United Kingdom" }, "Memento": { code: "us", label: "United States" }, "Whiplash": { code: "us", label: "United States" }, "Parasite": { code: "kr", label: "South Korea" }, "Oldboy": { code: "kr", label: "South Korea" }, "City of God": { code: "br", label: "Brazil" }, "Amélie": { code: "fr", label: "France" }, "Intouchables": { code: "fr", label: "France" }, "Your Name": { code: "jp", label: "Japan" }, "Princess Mononoke": { code: "jp", label: "Japan" }, "Akira": { code: "jp", label: "Japan" }, "Spider-Man: Into the Spider-Verse": { code: "us", label: "United States" }, "Spider-Man: Across the Spider-Verse": { code: "us", label: "United States" }, "Blade Runner 2049": { code: "us", label: "United States" }, "Mad Max: Fury Road": { code: "au", label: "Australia" }, "The Departed": { code: "us", label: "United States" }, "Django Unchained": { code: "us", label: "United States" } }; const IMDB_RATINGS = { "Breaking Bad": { rating: "9.5", type: "Series" }, "Attack on Titan": { rating: "9.1", type: "Series", id: "tt2560140" }, "Inception": { rating: "8.8", type: "Movie" }, "Interstellar": { rating: "8.7", type: "Movie", id: "tt0816692" }, "Spirited Away": { rating: "8.6", type: "Movie" }, "Red Dead Redemption 2": { rating: "9.7", type: "Game" }, "Baldur's Gate 3": { rating: "9.7", type: "Game" }, "Grand Theft Auto V": { rating: "9.5", type: "Game" }, "Half-Life": { rating: "9.3", type: "Game" }, "Hades": { rating: "9.1", type: "Game" }, "Hollow Knight": { rating: "8.9", type: "Game" }, "Undertale": { rating: "8.8", type: "Game" }, "The Last of Us Part II": { rating: "8.8", type: "Game" }, "Cyberpunk 2077": { rating: "8.6", type: "Game" }, "Deltarune": { rating: "8.6", type: "Game" }, "Stardew Valley": { rating: "8.5", type: "Game" }, "Portal 2": { id: "tt1648163", type: "Game" }, "Minecraft": { id: "tt2011970", type: "Game" }, "Subnautica": { id: "tt7728604", type: "Game" } }; function renderImdbRating(brand) { if (!brand) return ""; const entry = IMDB_RATINGS[brand.name]; const subcat = BRAND_SUBCATEGORIES[brand.name]; const isMedia = ["Movies", "Series", "Indie Games", "2A Games", "AAA Games", "Mobile Games"].includes(subcat); if (!entry && !isMedia) return ""; const imdbUrl = (entry && entry.id) ? "https://www.imdb.com/title/" + entry.id + "/" : "https://www.imdb.com/find/?q=" + encodeURIComponent(brand.name); if (entry && entry.rating) { return `<div class="brand-imdb-bar"><span class="imdb-logo-badge">IMDb</span><span class="imdb-score">★ <strong>${entry.rating}</strong> / 10</span><a class="imdb-link" href="${imdbUrl}" target="_blank" rel="noopener noreferrer">View on IMDb ↗</a></div>`; } return `<div class="brand-imdb-bar"><span class="imdb-logo-badge">IMDb</span><span class="imdb-score">View rating on IMDb</span><a class="imdb-link" href="${imdbUrl}" target="_blank" rel="noopener noreferrer">Open on IMDb ↗</a></div>`; } const METACRITIC_RATINGS = { "Grand Theft Auto V": { score: 97, note: "PS3/X360" }, "Red Dead Redemption 2": { score: 97, note: "PS4/XONE" }, "Half-Life": { score: 96, note: "PC" }, "Baldur's Gate 3": { score: 96, note: "" }, "Elden Ring": { score: 96, note: "PS5/XSX" }, "Portal 2": { score: 95, note: "" }, "Hades": { score: 93, note: "" }, "The Last of Us Part II": { score: 93, note: "" }, "Minecraft": { score: 93, note: "PC" }, "Undertale": { score: 92, note: "PC/PS4" }, "Celeste": { score: 92, note: "Switch" }, "Stardew Valley": { score: 89, note: "PC" }, "Dead Cells": { score: 89, note: "PS4" }, "Cuphead": { score: 88, note: "PC" }, "Subnautica": { score: 87, note: "" }, "Hollow Knight": { score: 87, note: "PC" }, "Cyberpunk 2077": { score: 86, note: "PC" }, "Deltarune": { score: 86, note: "" }, "Genshin Impact": { score: 84, note: "PC" }, "Terraria": { score: 83, note: "PC" }, "Breaking Bad": { score: 99, note: "Final Season" }, "Spirited Away": { score: 96, note: "" }, "Inception": { score: 74, note: "" }, "Interstellar": { score: 74, note: "" }, "Subway Surfers": { score: 71, note: "iOS" } }; function renderMetacriticRating(brand) { if (!brand) return ""; const eligibleSubs = ["Movies", "Series", "Indie Games", "2A Games", "AAA Games", "Mobile Games"]; const data = METACRITIC_RATINGS[brand.name]; const metaUrl = "https://www.metacritic.com/search/" + encodeURIComponent(brand.name) + "/"; if (data) { const colorClass = data.score >= 75 ? "meta-green" : data.score >= 50 ? "meta-yellow" : "meta-red"; return `<div class="brand-metacritic-bar"><span class="metacritic-score-badge ${colorClass}">${data.score}</span><span class="metacritic-label">Metacritic Metascore${data.note ? " · " + data.note : ""}</span><a class="metacritic-link" href="${metaUrl}" target="_blank" rel="noopener noreferrer">View on Metacritic ↗</a></div>`; } const subcat = brand.subcategory || BRAND_SUBCATEGORIES[brand.name]; if (eligibleSubs.includes(subcat) || brand.category === "Movies & TV") { return `<div class="brand-metacritic-bar"><span class="metacritic-score-badge meta-neutral">—</span><span class="metacritic-label">Metacritic</span><a class="metacritic-link" href="${metaUrl}" target="_blank" rel="noopener noreferrer">Open on Metacritic ↗</a></div>`; } return ""; } function renderOriginBadge(brand) { const origin = BRAND_ORIGINS[brand?.name]; if (!origin) return ""; const flagHtml = FLAGS[origin.code] || `<img src="https://flagcdn.com/w40/${origin.code}.png" alt="${escapeHtml(origin.label)}" loading="lazy" />`; const title = currentLang === "fr" ? `Fondée : ${origin.label}` : `Founded in ${origin.label}`; return `<span class="brand-origin-badge" title="${escapeHtml(title)}">${flagHtml}<span>${escapeHtml(origin.label)}</span></span>`; } const BRAND_PARENTS = { "Spirited Away": "Studio Ghibli", "Pixar": "Disney+", "Grand Theft Auto V": "Rockstar Games", "Red Dead Redemption 2": "Rockstar Games", "Hollow Knight": "Team Cherry", "The Last of Us Part II": "PlayStation", "Portal 2": "Valve", "Half-Life": "Valve", "Clash of Clans": "Supercell", "Brawl Stars": "Supercell", "Nutella": "Ferrero", "Nespresso": "Nestlé", "Rockstar Games": "Take-Two Interactive", "PlayStation": "Sony", "Arc'teryx": "Amer Sports", "Salomon": "Amer Sports", "COS": "H&M Group", "Hollow Knight: Silksong": "Team Cherry", "Fanta": "Coca-Cola", "Sprite": "Coca-Cola", "Elden Ring": "FromSoftware", "Cyberpunk 2077": "CD Projekt Red" }; function getParentBrand(brand) { const parentName = brand?.name ? BRAND_PARENTS[brand.name] : null; return parentName ? brands.find(b => b.name === parentName) || null : null; } function getChildBrands(brand) { return brand?.name ? brands.filter(b => BRAND_PARENTS[b.name] === brand.name) : []; } function getBannerSrc(brand) { const bannerKey = brand?.name ? Object.keys(BRAND_BANNER_URLS).find(k => k.toLowerCase() === brand.name.trim().toLowerCase()) : null; if (bannerKey) return BRAND_BANNER_URLS[bannerKey];
    const defaultMatch = DEFAULT_BRANDS.find(d => d.name === brand.name || d.id === brand.id);
    if (!brand.banner || brand.banner.includes("wikimedia.org")) {
        if (defaultMatch?.banner) return defaultMatch.banner;
       return generateBrandBannerSvg(brand);
    }
    if (brand.banner.startsWith("images/") && brand.banner.includes(" ")) {
        return encodeURI(brand.banner.replace(/\s+/g, "-"));
    }
    return brand.banner.includes(" ") ? encodeURI(brand.banner) : brand.banner;
}

function getLogoSrc(brand) {
    if (brand?.logo_url && String(brand.logo_url).trim() !== "") {
        return String(brand.logo_url).trim();
    }
    if (brand?.logo && typeof brand.logo === "string" && (brand.logo.includes("/") || brand.logo.includes("."))) {
        return brand.logo.trim();
    }
    if (BRAND_LOGO_FILES[brand?.name]) return BRAND_LOGO_FILES[brand?.name];
    if (brand?.url) { try { return `https://www.google.com/s2/favicons?domain=${new URL(brand.url).hostname}&sz=128`; } catch (e) {} }
    return "";
}

function getLogoFallbackText(brand) {
    if (
        brand?.logo &&
        typeof brand.logo === "string" &&
        !brand.logo.includes("/") &&
        !brand.logo.includes(".") &&
        brand.logo.trim() !== "" &&
        brand.logo !== "undefined"
    ) {
        return brand.logo.trim();
    }
    const cleanName = (brand?.name || "BR").replace(/[^a-zA-Z0-9]/g, "");
    return cleanName.slice(0, 2).toUpperCase() || "BR";
}

function renderBrandLogo(brand, className = "logo") {
    const src = getLogoSrc(brand);
    const fallbackText = getLogoFallbackText(brand);

    if (!src) {
        return `<div class="${className}">${fallbackText}</div>`;
    }

    return `
        <div class="${className} has-logo-img">
            <img src="${src}" alt="${brand.name} logo" loading="lazy"
                onerror="this.parentElement.classList.remove('has-logo-img'); this.parentElement.textContent='${fallbackText}';">
        </div>
    `;
}

function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2600);
}

function getFlagSvg(code) {
    return FLAGS[code] || `<span class="flag-icon" style="background:#e5e7eb;"></span>`;
}

function getCountryName(code) {
    const found = COUNTRY_LANGUAGES.find(c => c.code === code);
    return found ? found.name : "Morocco"; } function getActiveUserCountryCode() { return currentProfile?.country || localStorage.getItem("gfm_detected_country") || COUNTRY_LANGUAGES.find(c => c.lang === currentLang)?.code || "ma"; } function isBrandAvailableInCountry(brandName, countryCode) { const avail = BRAND_AVAILABILITY[brandName]; if (!avail || avail === "worldwide") return true; return Array.isArray(avail) && avail.includes(countryCode); } async function detectCountryCodeFromLocation() { const fallback = COUNTRY_LANGUAGES.find(c => c.lang === currentLang)?.code || "ma"; const url = userCoords ? `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${userCoords.lat}&longitude=${userCoords.lng}&localityLanguage=en` : "https://api.bigdatacloud.net/data/reverse-geocode-client?localityLanguage=en"; const controller = new AbortController(); const timeoutId = setTimeout(() => controller.abort(), 4000); try { const res = await fetch(url, { signal: controller.signal }); if (!res.ok) return fallback; const data = await res.json(); const code = (data.countryCode || "").toLowerCase(); if (code && COUNTRY_LANGUAGES.some(c => c.code === code)) { localStorage.setItem("gfm_detected_country", code); return code; } return fallback; } catch (err) { console.warn("Country detection failed:", err); return fallback; } finally { clearTimeout(timeoutId); }
}

function getBrandDescription(brand) {
    if (currentLang !== "en" && BRAND_TRANSLATIONS[currentLang]?.[brand.name]) {
        return BRAND_TRANSLATIONS[currentLang][brand.name];
    }
    return brand.description || "";
}

function isNewBrand(listedDate) {
    if (!listedDate) return false;
    const parts = listedDate.split("-");
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1] || "1", 10) - 1;
    if (isNaN(year)) return false;
    const brandDate = new Date(year, month, 1);
    const oneYearAgo = new Date();
    oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
    return brandDate >= oneYearAgo;
}

function calculateBrandStats(brandId) {
    const brandReviews = reviews.filter(r => r.brand_id === brandId);
    const verifiedList = brandReviews.filter(r => r.is_verified);
    const unverifiedList = brandReviews.filter(r => !r.is_verified);

    const avg = arr => {
        if (!arr.length) return null;
        return arr.reduce((acc, item) => acc + Number(item.rating), 0) / arr.length;
    };

    const verifiedAvg = avg(verifiedList);
    const unverifiedAvg = avg(unverifiedList);
    const globalAvg = avg(brandReviews);

    return {
        verifiedAvg,
        unverifiedAvg,
        globalAvg,
        totalCount: brandReviews.length,
        verifiedCount: verifiedList.length
    };
}

function formatScore(val) {
    return val === null || val === undefined || isNaN(val) ? "0.0" : Number(val).toFixed(1);
}

function getCardScoreBadge(stats) {
    if (currentSort.startsWith("verified")) {
        return stats.verifiedAvg !== null ? `${formatScore(stats.verifiedAvg)}/10` : `${formatScore(stats.globalAvg)}/10`;
    }
    if (currentSort.startsWith("unverified")) {
        return stats.unverifiedAvg !== null ? `${formatScore(stats.unverifiedAvg)}/10` : `${formatScore(stats.globalAvg)}/10`;
    }
    return `${formatScore(stats.globalAvg)}/10`;
}

function toggleMobileSidebar(forceState) {
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (!sidebar || !backdrop) return;
    const shouldOpen = typeof forceState === "boolean" ? forceState : !sidebar.classList.contains("open");
    sidebar.classList.toggle("open", shouldOpen);
    backdrop.classList.toggle("open", shouldOpen);
}
window.toggleMobileSidebar = toggleMobileSidebar;

function applyTranslations() {
    const t = UI_TEXT[currentLang] || UI_TEXT.en;
    document.documentElement.lang = currentLang;
    document.documentElement.dir = t.dir;

    const sidebarTitle = document.getElementById("sidebarTitle");
    if (sidebarTitle) sidebarTitle.textContent = t.categoriesTitle;

    const sortLabel = document.getElementById("sortLabel");
    if (sortLabel) sortLabel.textContent = t.sortLabel;

    const searchInput = document.getElementById("search");
    if (searchInput) searchInput.placeholder = t.searchPlaceholder;

    document.querySelectorAll(".cat-label").forEach(el => {
        const key = el.getAttribute("data-cat-name");
        if (key && t.catNames[key]) {
            el.textContent = t.catNames[key];
        }
    });

    const sectionTitle = document.getElementById("section-title");
    if (sectionTitle) {
        sectionTitle.textContent = t.catNames[activeCategory] || activeCategory;
    }

    renderAuthUI();
    renderCatalog();
    if (activeDetailBrandId !== null) {
        renderBrandDetail(activeDetailBrandId);
    }
    const profilePage = document.getElementById("profilePage");
    if (profilePage && profilePage.classList.contains("active")) {
        renderProfilePage();
    }
}

function changeLanguage(lang) {
    currentLang = UI_TEXT[lang] ? lang : "en";
    localStorage.setItem("gfm_lang", currentLang);
    applyTranslations();
}
window.changeLanguage = changeLanguage;

function renderAuthUI() {
    const container = document.getElementById("authContainer");
    const t = UI_TEXT[currentLang] || UI_TEXT.en;
    if (!container) return;

    if (!currentUser) {
        container.innerHTML = `<button class="auth-btn" onclick="openModal()">${t.signIn}</button>`;
        return;
    }

    const displayName = currentProfile?.username || currentUser.user_metadata?.username || currentUser.email?.split("@")[0] || "User";
    const avatarUrl = currentProfile?.avatar_url;
    const avatarHtml = avatarUrl
        ? `<img src="${avatarUrl}" alt="${displayName}">`
        : `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg>`;

    container.innerHTML = `
        <div class="user-trigger" onclick="openProfilePage()">
            <div class="avatar-container">${avatarHtml}</div>
            <span class="username-label">${displayName}</span>
        </div>
    `;
}

function openModal(mode = "signup") {
    const t = UI_TEXT[currentLang] || UI_TEXT.en;
    isSignupMode = mode === "signup";
    const overlay = document.getElementById("modalOverlay");
    const usernameWrap = document.getElementById("usernameWrap");
    const title = document.getElementById("modalTitle");
    const subtitle = document.getElementById("modalSubtitle");
    const submitBtn = document.getElementById("modalSubmit");
    const toggleSpan = document.getElementById("modalToggle");
    const errEl = document.getElementById("authError");
    const infoEl = document.getElementById("authInfo");
    const boxEl = document.getElementById("authFeedbackBox");
    const resendBtn = document.getElementById("resendVerificationBtn");

    if (errEl) errEl.textContent = "";
    if (infoEl) infoEl.textContent = "";
    if (boxEl) boxEl.classList.remove("has-content");
    if (resendBtn) resendBtn.classList.remove("visible");

    if (isSignupMode) {
        if (usernameWrap) usernameWrap.style.display = "flex";
        if (title) title.textContent = t.createAccount;
        if (subtitle) subtitle.textContent = t.authSubtitleSignup;
        if (submitBtn) submitBtn.textContent = t.signUp;
        if (toggleSpan) toggleSpan.innerHTML = `${t.alreadyAccount} <strong>${t.signIn}</strong>`;
    } else {
        if (usernameWrap) usernameWrap.style.display = "none";
        if (title) title.textContent = t.signIn;
        if (subtitle) subtitle.textContent = t.authSubtitleSignin;
        if (submitBtn) submitBtn.textContent = t.signIn;
        if (toggleSpan) toggleSpan.innerHTML = `${t.needAccount} <strong>${t.signUp}</strong>`;
    }

    if (overlay) overlay.classList.add("open");
}
window.openModal = openModal;

function closeModal() {
    const overlay = document.getElementById("modalOverlay");
    if (overlay) overlay.classList.remove("open");
}
window.closeModal = closeModal;

function toggleAuthMode() {
    openModal(isSignupMode ? "signin" : "signup");
}
window.toggleAuthMode = toggleAuthMode;

function togglePasswordVisibility() {
    const input = document.getElementById("passwordInput");
    if (!input) return;
    input.type = input.type === "password" ? "text" : "password";
}
window.togglePasswordVisibility = togglePasswordVisibility;

function setAuthFeedback({ error = "", info = "", showResend = false }) {
    const errEl = document.getElementById("authError");
    const infoEl = document.getElementById("authInfo");
    const boxEl = document.getElementById("authFeedbackBox");
    const resendBtn = document.getElementById("resendVerificationBtn");

    if (errEl) errEl.textContent = error;
    if (infoEl) infoEl.textContent = info;
    if (resendBtn) resendBtn.classList.toggle("visible", Boolean(showResend));
    if (boxEl) boxEl.classList.toggle("has-content", Boolean(error || info || showResend));
}

async function resendVerificationEmail() {
    const t = UI_TEXT[currentLang] || UI_TEXT.en;
    const emailInput = document.getElementById("emailInput");
    const targetEmail = (emailInput?.value.trim() || pendingUnverifiedEmail || "").trim().toLowerCase();
    if (!targetEmail) {
        setAuthFeedback({ error: "Enter your email address first." });
        return;
    }

    const resendBtn = document.getElementById("resendVerificationBtn");
    if (resendBtn) resendBtn.disabled = true;

    const { error } = await supabase.auth.resend({
        type: "signup",
        email: targetEmail,
        options: { emailRedirectTo: DEFAULT_REDIRECT_URL }
    });

    if (resendBtn) resendBtn.disabled = false;

    if (error) {
        setAuthFeedback({ error: formatAuthError(error, t), showResend: true });
    } else {
        setAuthFeedback({ info: t.verificationSent, showResend: true });
    }
}
window.resendVerificationEmail = resendVerificationEmail;

const EMAIL_REGEX = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i; function isValidEmail(email) { return EMAIL_REGEX.test(email); } function formatAuthError(error, t) { if (!error) return "Unexpected authentication error."; const msg = String(error.message || "").trim(); const code = String(error.code || "").trim().toLowerCase(); const status = Number(error.status || 0); const lower = msg.toLowerCase(); if (status === 429 || code === "over_email_send_rate_limit" || lower.includes("rate limit")) { return "Too many confirmation emails were sent. Please wait a bit before trying again."; } if (code === "user_already_exists" || lower.includes("already registered") || lower.includes("already exists")) { return "An account already exists with this email. Please sign in instead."; } if (code === "email_address_invalid" || lower.includes("invalid email") || lower.includes("unable to validate email")) { return "Please enter a valid email address."; } if (lower.includes("error sending confirmation email") || lower.includes("smtp")) { return "Failed to send confirmation email. Please try again later or check Supabase email/SMTP settings."; } if (code === "weak_password" || lower.includes("weak_password") || (lower.includes("password") && (lower.includes("6") || lower.includes("short") || lower.includes("weak")))) { return t?.shortPasswordError || "Password must be at least 6 characters long."; } if (code === "signup_disabled" || lower.includes("signups not allowed")) { return "Signups are currently disabled. Please check your Supabase Auth settings."; } return msg || "Unexpected authentication error."; } async function handleAuth() {
    const t = UI_TEXT[currentLang] || UI_TEXT.en;
    const usernameInput = document.getElementById("usernameInput");
    const emailInput = document.getElementById("emailInput");
    const passwordInput = document.getElementById("passwordInput");
    const submitBtn = document.getElementById("modalSubmit");

    const username = usernameInput?.value.trim() || "";
    const email = (emailInput?.value || "").trim().toLowerCase();
    const password = passwordInput?.value || "";

    setAuthFeedback({});

    if (!email || !password) {
        setAuthFeedback({ error: t.missingAuthFields });
        return;
    }

    if (!isValidEmail(email)) { setAuthFeedback({ error: "Please enter a valid email address." }); return; } if (password.length < 6) {
        setAuthFeedback({ error: t.shortPasswordError });
        return;
    }

    if (submitBtn) submitBtn.disabled = true;

    try {
        if (isSignupMode) {
            const chosenUsername = username || email.split("@")[0] || "User"; const detectedCode = await detectCountryCodeFromLocation(); try { localStorage.setItem("gfm_pending_signup_country", detectedCode); } catch (_) {}
            const { data, error } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    emailRedirectTo: DEFAULT_REDIRECT_URL,
                    data: { username: chosenUsername }
                }
            });

            if (error) {
                setAuthFeedback({ error: formatAuthError(error, t) });
                return;
            }
      if (Array.isArray(data?.user?.identities) && data.user.identities.length === 0) {
          setAuthFeedback({ error: "An account already exists with this email. Please sign in instead." });
          return;
      }
            
            pendingUnverifiedEmail = email;

            if (data?.user && !data?.session) {
                setAuthFeedback({ info: t.signupVerifyNotice, showResend: true });
            } else if (data?.user) {
                const profileResult = await ensureProfileExists(data.user, chosenUsername);
                if (profileResult?.error) {
                    setAuthFeedback({ error: profileResult.error.message || "Profile creation failed." });
                    return;
                }
                await loadUserSessionData(data.user);
                closeModal();
                showToast(t.profileUpdated);
            }
        } else {
            const { data, error } = await supabase.auth.signInWithPassword({ email, password });
            if (error) {
                const isUnconfirmed = /confirm|verify|email not confirmed/i.test(error.message);
                pendingUnverifiedEmail = email;
                setAuthFeedback({
                    error: isUnconfirmed ? t.emailNotVerified : formatAuthError(error, t),
                    showResend: isUnconfirmed
                });
                return;
            }
            if (data?.user) {
                await loadUserSessionData(data.user);
                closeModal();
                showToast(t.profileUpdated);
            }
        }
    } catch (err) {
        console.error("Auth error:", err);
        setAuthFeedback({ error: err?.message || "Unexpected authentication error." });
    } finally {
        if (submitBtn) submitBtn.disabled = false;
    }
}
window.handleAuth = handleAuth;

async function ensureProfileExists(user, fallbackUsername = "") {
    if (!user) return { profile: null, error: null };

    // defaultCountry resolved when creating profile
    const chosenUsername = (
        fallbackUsername ||
        user.user_metadata?.username ||
        user.email?.split("@")[0] ||
        "User"
    ).trim();

    const { data: existing, error: selectError } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();

    if (selectError) {
        console.error("Error reading profile:", selectError);
        return { profile: currentProfile, error: selectError };
    }

    if (existing) {
        currentProfile = existing;
        return { profile: existing, error: null };
    }

    const defaultCountry = localStorage.getItem("gfm_pending_signup_country") || await detectCountryCodeFromLocation(); const payload = {
        id: user.id,
        username: chosenUsername,
        country: defaultCountry,
        favorites: []
    };

    const { data: upserted, error: upsertError } = await supabase
        .from("profiles")
        .upsert(payload, { onConflict: "id" })
        .select()
        .single();

    if (upsertError) {
        console.error("Error creating profile in Supabase:", upsertError);
        currentProfile = currentProfile || payload;
        return { profile: currentProfile, error: upsertError };
    }

    localStorage.removeItem("gfm_pending_signup_country"); currentProfile = upserted || payload;
    return { profile: currentProfile, error: null };
}

async function loadUserSessionData(user) {
    currentUser = user;
    if (!user) {
        currentProfile = null;
        userVotes = {};
        renderAuthUI();
        return;
    }

    await ensureProfileExists(user);

    const { data: votesData, error: votesError } = await supabase
        .from("review_votes")
        .select("review_id, vote_type")
        .eq("user_id", user.id);

    if (votesError) {
        console.error("Error loading review votes:", votesError);
    }

    userVotes = {};
    if (Array.isArray(votesData)) {
        votesData.forEach(v => {
            userVotes[v.review_id] = v.vote_type;
        });
    }
    renderAuthUI();
}

async function signOutUser() {
    await supabase.auth.signOut();
    currentUser = null;
    currentProfile = null;
    userVotes = {};
    closeProfilePage();
    renderAuthUI();
    renderCatalog();
}
window.signOutUser = signOutUser;

async function toggleFavorite(brandId, event) {
    if (event) event.stopPropagation();
    const t = UI_TEXT[currentLang] || UI_TEXT.en;
    if (!currentUser) {
        showToast(t.loginRequired);
        openModal("signin");
        return;
    }

    const prevFavs = Array.isArray(currentProfile?.favorites) ? [...currentProfile.favorites] : []; const favs = [...prevFavs];
    const idx = favs.indexOf(brandId);
    if (idx >= 0) {
        favs.splice(idx, 1);
    } else {
        favs.push(brandId);
    }

    const isFav = idx < 0; currentProfile = { ...(currentProfile || { id: currentUser.id }), favorites: favs }; syncFavoriteButtons(brandId, isFav); renderCatalog(); if (document.getElementById("profilePage")?.classList.contains("active")) renderProfilePage();
    const { error } = await supabase.from("profiles").update({ favorites: favs }).eq("id", currentUser.id);
    if (error) {
        console.error("Error updating favorites:", error); currentProfile = { ...(currentProfile || { id: currentUser.id }), favorites: prevFavs }; syncFavoriteButtons(brandId, !isFav); renderCatalog(); if (document.getElementById("profilePage")?.classList.contains("active")) renderProfilePage(); showToast(error.message || "Failed to update favorites. Please try again.");
    }

    renderCatalog();
    if (false && activeDetailBrandId === brandId) {
        renderBrandDetail(brandId);
    }
    const profilePage = document.getElementById("profilePage");
    if (profilePage && profilePage.classList.contains("active")) {
        renderProfilePage();
    }
}
function syncFavoriteButtons(brandId, isFav) { const t = UI_TEXT[currentLang] || UI_TEXT.en; const idStr = String(brandId); document.querySelectorAll('.quick-fav-btn[data-brand-id="' + idStr + '"]').forEach(btn => btn.classList.toggle("active", isFav)); if (activeDetailBrandId !== null && String(activeDetailBrandId) === idStr) { document.querySelectorAll('#brandDetailContent .favorite-btn').forEach(btn => { btn.classList.toggle("active", isFav); btn.textContent = isFav ? t.inFav : t.addFav; }); } } window.syncFavoriteButtons = syncFavoriteButtons; window.toggleFavorite = toggleFavorite;

function openProfilePage() {
    if (!currentUser) return;
    const page = document.getElementById("profilePage");
    if (!page) return;
    renderProfilePage();
    page.classList.add("active");
}
window.openProfilePage = openProfilePage;

function closeProfilePage() {
    const page = document.getElementById("profilePage");
    if (page) page.classList.remove("active");
    const menu = document.getElementById("countryMenu");
    if (menu) menu.classList.remove("open");
}
window.closeProfilePage = closeProfilePage;

function toggleCountryMenu(event) {
    if (event) event.stopPropagation();
    const menu = document.getElementById("countryMenu");
    if (!menu) return;
    const isOpen = menu.classList.toggle("open");
    if (isOpen) {
        const searchInput = document.getElementById("countrySearchInput");
        if (searchInput) {
            searchInput.value = "";
            filterCountryOptions("");
            setTimeout(() => searchInput.focus(), 20);
        }
    }
}
window.toggleCountryMenu = toggleCountryMenu;

function filterCountryOptions(query) {
    const q = (query || "").trim().toLowerCase();
    document.querySelectorAll("#countryOptionsList .country-option").forEach(btn => {
        const name = (btn.getAttribute("data-country-name") || "").toLowerCase();
        const code = (btn.getAttribute("data-country-code") || "").toLowerCase();
        btn.style.display = (!q || name.includes(q) || code.includes(q)) ? "flex" : "none";
    });
}
window.filterCountryOptions = filterCountryOptions;

function selectCountryOption(code) {
    const hiddenInput = document.getElementById("profileCountryInput");
    const triggerCode = document.getElementById("selectedCountryFlag");
    const triggerName = document.getElementById("selectedCountryName");
    const previewFlag = document.getElementById("previewCountryFlag");
    const previewName = document.getElementById("previewCountryName");
    const previewLang = document.getElementById("previewCountryLang");

    const countryObj = COUNTRY_LANGUAGES.find(c => c.code === code) || COUNTRY_LANGUAGES[0];
    if (hiddenInput) hiddenInput.value = countryObj.code;
    if (triggerCode) triggerCode.innerHTML = getFlagSvg(countryObj.code);
    if (triggerName) triggerName.textContent = countryObj.name;
    if (previewFlag) previewFlag.innerHTML = getFlagSvg(countryObj.code);
    if (previewName) previewName.textContent = countryObj.name;
    if (previewLang) previewLang.textContent = `Language: ${countryObj.lang.toUpperCase()}`;

    document.querySelectorAll("#countryOptionsList .country-option").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-country-code") === countryObj.code);
    });

    const menu = document.getElementById("countryMenu");
    if (menu) menu.classList.remove("open");
}
window.selectCountryOption = selectCountryOption;

function renderProfilePage() {
    const container = document.getElementById("profileContentContainer");
    const t = UI_TEXT[currentLang] || UI_TEXT.en;
    if (!container || !currentUser) return;

    const userReviews = reviews.filter(r => r.user_id === currentUser.id);
    const verifiedUserReviews = userReviews.filter(r => r.is_verified);
    const favIds = Array.isArray(currentProfile?.favorites) ? currentProfile.favorites : [];
    const favBrands = brands.filter(b => favIds.includes(b.id));
    const currentCountryCode = currentProfile?.country || "ma";
    const currentCountryObj = COUNTRY_LANGUAGES.find(c => c.code === currentCountryCode) || COUNTRY_LANGUAGES[0];

    const avatarHtml = currentProfile?.avatar_url
        ? `<img src="${currentProfile.avatar_url}" alt="Avatar">`
        : `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg>`;

    const favHtml = favBrands.length
        ? favBrands.map(b => `
            <div class="favorite-item">
                <div class="favorite-brand-info">
                    <strong>${b.name}</strong>
                    <span style="font-size:12px;color:#666;">${t.catNames[b.category] || b.category}</span>
                </div>
                <div class="favorite-actions">
                    <button class="back-btn" onclick="closeProfilePage(); openBrandDetail(${b.id});">Open</button>
                    <button class="vote-btn" onclick="toggleFavorite(${b.id}, event)">♥</button>
                </div>
            </div>
        `).join("")
        : `<p style="color:#666;font-size:13.5px;">${t.noFavorites}</p>`;

    const countryOptionsHtml = COUNTRY_LANGUAGES.map(c => `
        <button type="button" class="country-option ${c.code === currentCountryObj.code ? "active" : ""}"
            data-country-code="${c.code}" data-country-name="${c.name}" onclick="selectCountryOption('${c.code}')">
            <span class="country-option-left">
                ${getFlagSvg(c.code)}
                <span>${c.name}</span>
            </span>
            <span class="country-lang-badge">${c.lang.toUpperCase()}</span>
        </button>
    `).join("");

    container.innerHTML = `
        <div class="profile-hero-card">
            <div class="profile-main-info">
                <div class="profile-avatar-wrapper" onclick="document.getElementById('avatarUpload').click()">
                    <div class="profile-big-avatar">${avatarHtml}</div>
                    <span class="avatar-edit-badge">Edit</span>
                </div>
                <div class="profile-details">
                    <h2>${currentProfile?.username || "User"}</h2>
                    <p>${currentUser.email || ""}</p>
                    <div class="profile-meta-chips">
                        <span class="meta-chip">${getFlagSvg(currentCountryObj.code)} ${currentCountryObj.name}</span>
                        <span class="meta-chip verified-chip">✓ ${verifiedUserReviews.length} ${t.verifiedReviews}</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <h5>${t.totalReviews}</h5>
                <div class="number">${userReviews.length}</div>
                <span class="stat-sub">${t.favoriteBrands}: ${favBrands.length}</span>
            </div>
            <div class="stat-card">
                <h5>${t.verifiedReviews}</h5>
                <div class="number verified">${verifiedUserReviews.length}</div>
                <span class="stat-sub">${currentCountryObj.name}</span>
            </div>
        </div>

        <div class="favorites-section">
            <div class="section-card-header">
                <h3>${t.favoriteBrands}</h3>
                <span class="result-count">${favBrands.length}</span>
            </div>
            <div class="favorites-list">${favHtml}</div>
        </div>

        <div class="settings-section">
            <div class="section-card-header">
                <h3>${t.accountSettings}</h3>
            </div>
            <div class="form-group">
                <label for="profileUsernameInput">${t.usernamePlaceholder}</label>
                <input type="text" id="profileUsernameInput" value="${currentProfile?.username || ""}">
            </div>
            <div class="form-group">
                <label>${t.countryLabel}</label>
                <input type="hidden" id="profileCountryInput" value="${currentCountryObj.code}">
                <div class="country-picker" id="countryPicker">
                    <button type="button" class="country-trigger" onclick="toggleCountryMenu(event)">
                        <span class="country-trigger-left">
                            <span id="selectedCountryFlag">${getFlagSvg(currentCountryObj.code)}</span>
                            <span id="selectedCountryName">${currentCountryObj.name}</span>
                        </span>
                        <span>▾</span>
                    </button>
                    <div class="country-menu" id="countryMenu" onclick="event.stopPropagation()">
                        <input type="text" id="countrySearchInput" class="country-search-input"
                            placeholder="${t.countryPlaceholder}" oninput="filterCountryOptions(this.value)">
                        <div id="countryOptionsList">${countryOptionsHtml}</div>
                    </div>
                </div>
                <div class="country-preview-row">
                    <span id="previewCountryFlag">${getFlagSvg(currentCountryObj.code)}</span>
                    <strong id="previewCountryName">${currentCountryObj.name}</strong>
                    <span id="previewCountryLang">Language: ${currentCountryObj.lang.toUpperCase()}</span>
                </div>
            </div>
            <div class="profile-actions-bar">
                <button class="logout-profile-btn" onclick="signOutUser()">${t.signOut}</button>
                <div class="profile-actions-right">
                    <button class="save-profile-btn" onclick="saveProfileChanges()">${t.saveChanges}</button>
                </div>
            </div>
        </div>
    `;
}

async function saveProfileChanges() {
    if (!currentUser) return;
    const t = UI_TEXT[currentLang] || UI_TEXT.en;
    const usernameInput = document.getElementById("profileUsernameInput");
    const countryInput = document.getElementById("profileCountryInput");

    const nextUsername = usernameInput?.value.trim() || currentProfile?.username || "User";
    const nextCountry = countryInput?.value || currentProfile?.country || "ma";

    const { data, error } = await supabase
        .from("profiles")
        .upsert(
            { id: currentUser.id, username: nextUsername, country: nextCountry },
            { onConflict: "id" }
        )
        .select()
        .single();

    if (!error) {
        currentProfile = data || { ...(currentProfile || {}), username: nextUsername, country: nextCountry };
        const matchedCountry = COUNTRY_LANGUAGES.find(c => c.code === nextCountry);
        if (matchedCountry && matchedCountry.lang !== currentLang && UI_TEXT[matchedCountry.lang]) {
            currentLang = matchedCountry.lang;
            localStorage.setItem("gfm_lang", currentLang);
            const langSelect = document.getElementById("langSelect");
            if (langSelect) langSelect.value = currentLang;
            applyTranslations();
        }
        renderAuthUI();
        renderProfilePage();
        showToast(t.profileUpdated);
    } else {
        console.error("Error saving profile:", error);
        showToast(error.message || "Error saving profile");
    }
}
window.saveProfileChanges = saveProfileChanges;

async function handleAvatarChange(event) {
    const file = event?.target?.files?.[0];
    if (!file || !currentUser) return;
    const t = UI_TEXT[currentLang] || UI_TEXT.en;

    const ext = file.name.split(".").pop() || "png";
    const path = `${currentUser.id}/avatar.${ext}`;

    const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(path, file, { upsert: true });

    if (!uploadError) {
        const { data: urlData } = supabase.storage.from("avatars").getPublicUrl(path);
        const publicUrl = `${urlData.publicUrl}?t=${Date.now()}`;
        await supabase.from("profiles").update({ avatar_url: publicUrl }).eq("id", currentUser.id);
        currentProfile = { ...(currentProfile || {}), avatar_url: publicUrl };
        renderAuthUI();
        renderProfilePage();
        showToast(t.avatarUpdated);
    }
}
window.handleAvatarChange = handleAvatarChange;

const MAX_BRAND_VISITS = 400;
function getLocalVisitTotals() { try { return JSON.parse(localStorage.getItem("gfm_brand_visit_totals") || "{}"); } catch (e) { return {}; } } function saveLocalVisitTotal(brandId, total) { try { const totals = getLocalVisitTotals(); totals[brandId] = total; localStorage.setItem("gfm_brand_visit_totals", JSON.stringify(totals)); } catch (e) {} } function getUserBrandVisitMap() {
    try {
        return JSON.parse(localStorage.getItem("gfm_user_brand_visits") || "{}");
    } catch (e) {
        return {};
    }
}
function openPrivacyPolicy() {
    const modal = document.getElementById("privacyModal");
    if (modal) modal.classList.remove("hidden");
}
function closePrivacyPolicy() {
    const modal = document.getElementById("privacyModal");
    if (modal) modal.classList.add("hidden");
}
window.openPrivacyPolicy = openPrivacyPolicy;
window.closePrivacyPolicy = closePrivacyPolicy;

async function openBrandDetail(brandId) {
    const brand = brands.find(b => Number(b.id) === Number(brandId));
    if (!brand) return; const visitMap = getUserBrandVisitMap(); const userVisits = Number(visitMap[brand.id] || 0); if (userVisits >= MAX_BRAND_VISITS) { alert(`Visit limit reached: per our Privacy Policy, you cannot visit ${brand.name} more than ${MAX_BRAND_VISITS} times.`); return; } visitMap[brand.id] = userVisits + 1; try { localStorage.setItem("gfm_user_brand_visits", JSON.stringify(visitMap)); } catch (e) {}

    activeDetailBrandId = brand.id;
    activeReviewFilter = "all";
    activeReviewSort = "recent";

    const nextVisits = (brand.visits || 0) + 1;
    brand.visits = nextVisits; saveLocalVisitTotal(brand.id, nextVisits);

    const page = document.getElementById("brandDetailPage");
    if (page) {
        renderBrandDetail(brand.id);
        page.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    renderCatalog();

    try {
        const { error: visitError } = await supabase.from("brands").update({ visit_count: nextVisits }).eq("id", brand.id); if (visitError) { console.warn("Supabase visit_count update failed:", visitError.message); }
    } catch (err) {
        console.warn("Could not persist brand visit:", err);
    }
}
window.openBrandDetail = openBrandDetail;

function closeBrandDetail() {
    activeDetailBrandId = null;
    const page = document.getElementById("brandDetailPage");
    if (page) page.classList.remove("active");
}
window.closeBrandDetail = closeBrandDetail;

function setReviewFilter(filter) {
    activeReviewFilter = filter;
    if (activeDetailBrandId !== null) renderBrandDetail(activeDetailBrandId);
}
window.setReviewFilter = setReviewFilter;

function setReviewSort(sortVal) {
    activeReviewSort = sortVal;
    if (activeDetailBrandId !== null) renderBrandDetail(activeDetailBrandId);
}
window.setReviewSort = setReviewSort;

function renderBrandDetail(brandId) {
    const brand = brands.find(b => b.id === brandId);
    const contentEl = document.getElementById("brandDetailContent");
    const bannerEl = document.querySelector("#brandDetailPage .brand-banner");
    const t = UI_TEXT[currentLang] || UI_TEXT.en;
    if (!brand || !contentEl) return;

    const bannerSrc = getBannerSrc(brand);

    if (bannerEl) {
        bannerEl.style.backgroundImage = bannerSrc ? `url("${bannerSrc}")` : "none";
        bannerEl.classList.toggle("banner-framework", brand.name === "Patagonia");
    }

    const stats = calculateBrandStats(brand.id); const parentBrand = getParentBrand(brand); const childBrands = getChildBrands(brand); const parentBrandHtml = parentBrand ? `<div class="brand-relations-section"><h4>Owned by</h4><div class="brand-relations-list"><button type="button" class="brand-relation-chip" onclick="openBrandDetail(${parentBrand.id})"><img src="${getBannerSrc(parentBrand)}" alt="${escapeHtml(parentBrand.name)}" onerror="this.style.display='none'" /><span>${escapeHtml(parentBrand.name)}</span></button></div></div>` : ""; const childBrandsHtml = childBrands.length ? `<div class="brand-relations-section"><h4>Owned Brands</h4><div class="brand-relations-list">${childBrands.map(child => `<button type="button" class="brand-relation-chip" onclick="openBrandDetail(${child.id})"><img src="${getBannerSrc(child)}" alt="${escapeHtml(child.name)}" onerror="this.style.display='none'" /><span>${escapeHtml(child.name)}</span></button>`).join("")}</div></div>` : "";
    const favIds = Array.isArray(currentProfile?.favorites) ? currentProfile.favorites : [];
    const isFav = favIds.includes(brand.id);

    let brandReviews = reviews.filter(r => r.brand_id === brand.id);
    if (activeReviewFilter === "verified") {
        brandReviews = brandReviews.filter(r => r.is_verified);
    }

    brandReviews = [...brandReviews].sort((a, b) => {
        if (activeReviewSort === "helpful") return (b.upvotes || 0) - (a.upvotes || 0);
        if (activeReviewSort === "highest") return Number(b.rating) - Number(a.rating);
        if (activeReviewSort === "lowest") return Number(a.rating) - Number(b.rating);
        return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });

    const reviewsHtml = brandReviews.length
        ? brandReviews.map(rev => {
            const myVote = userVotes[rev.id] || null;
            const dateStr = rev.created_at ? new Date(rev.created_at).toLocaleDateString() : "";
const isOwnReview = Boolean(currentUser && rev.user_id && String(rev.user_id) === String(currentUser.id));
            return `
                <div class="review-card">
                    <div class="review-header">
                        <div class="reviewer-info">
                            <span>${escapeHtml(rev.username || "User")}</span>
                            <span style="font-size:12px;color:${rev.is_verified ? "#00a86b" : "#888"};">
                                ${rev.is_verified ? t.verifiedBuyer : t.unverifiedReviewer}
                            </span>
                        </div>
                        <span class="score">${Number(rev.rating).toFixed(1)}/10</span>
                    </div>
                    <p class="review-text">${escapeHtml(rev.comment || rev.text || "")}</p>
                    ${rev.proof_url ? `<div class="review-proof-preview"><a href="${escapeHtml(rev.proof_url)}" target="_blank" rel="noopener noreferrer"><img src="${escapeHtml(rev.proof_url)}" alt="Review proof" loading="lazy"><span>View proof</span></a></div>` : ""}
                    ${rev.ai_reason ? `<div class="review-ai-note">AI check: ${escapeHtml(rev.ai_reason)}</div>` : ""}
                    <div class="review-footer">
                        <span class="review-date">${dateStr}</span>
                        <div class="vote-area">
                            <button class="vote-btn ${myVote === "up" ? "active-up" : ""}" onclick="voteReview(${rev.id}, 'up')">
                                ▲ <span>${rev.upvotes || 0}</span>
                            </button>
                            <button class="vote-btn ${myVote === "down" ? "active-down" : ""}" onclick="voteReview(${rev.id}, 'down')">
                                ▼ <span>${rev.downvotes || 0}</span>
                            </button>
                        </div>
${isOwnReview ? `<button type="button" class="delete-review-btn" onclick="deleteReview('${rev.id}', ${brand.id})">Delete</button>` : ""}
                    </div>
                </div>
            `;
        }).join("")
        : `<div class="empty">${t.noReviews || "No reviews yet."}</div>`;

    contentEl.innerHTML = `
        <div class="brand-detail-top-bar">
            <button class="back-btn" onclick="closeBrandDetail()">${t.backToCatalog}</button>
            <div class="action-buttons-group">
                <button type="button" class="favorite-btn ${isFav ? "active" : ""}" data-brand-id="${brand.id}" onclick="toggleFavorite(${brand.id}, event)">
                    ${isFav ? t.inFav : t.addFav}
                </button>
                ${brand.url ? `<a class="official-link-btn" href="${/^https?:\/\//i.test(brand.url) ? brand.url : "https://" + brand.url}" target="_blank" rel="noopener noreferrer">${t.visitSite} ↗</a>` : ""}
            </div>
        </div>

        <div class="brand-header-info">
            ${renderBrandLogo(brand, "brand-detail-logo")}
            <div class="brand-detail-title-area">
                <h2>${brand.name}</h2>
                <span class="cat-tag">${t.catNames[brand.category] || brand.category} · ${t.visits}: ${brand.visits || 0} · ${t.listed}: ${brand.listed_date || ""}</span> ${renderOriginBadge(brand)}
            </div>
        </div>

        <p class="description">${getBrandDescription(brand)}</p><div class="detail-availability">${renderAvailability(brand, true)}</div>${(() => { if (!PHYSICAL_BRAND_MATCHERS[brand.name]) return ""; const nearest = nearbyLocations[brand.name]; const mapsUrl = getGoogleMapsSearchUrl(brand.name); let nearestHtml = ""; if (nearest) { const dist = nearest.distanceKm < 10 ? nearest.distanceKm.toFixed(1) : Math.round(nearest.distanceKm); nearestHtml = `<span>📍 ${dist} km away${nearest.address ? " · " + escapeHtml(nearest.address) : ""}</span>`; } else if (isLocating) { nearestHtml = `<span>📍 Locating nearby stores...</span>`; } else if (userCoords) { const nKey = `${brand.name}|${userCoords.lat.toFixed(2)}|${userCoords.lng.toFixed(2)}`; if (!nominatimChecked.has(nKey)) { nearestHtml = `<span>📍 Checking nearby stores via Nominatim...</span>`; setTimeout(() => fetchBrandLocationFromNominatim(brand.name, userCoords.lat, userCoords.lng), 0); } else if (nominatimLoading) { nearestHtml = `<span>📍 Checking nearby stores via Nominatim...</span>`; } else if (osmError) { nearestHtml = `<span class="location-status-error">OSM lookup failed (${osmError}) — try refreshing or open Google Maps</span>`; } else { nearestHtml = `<span class="location-status-empty">No location found within ${OSM_SEARCH_RADIUS_KM} km via OSM</span>`; } } const btnLabel = userCoords ? "Refresh location" : "📍 Use my location"; return `<div class="detail-locations"><div class="detail-locations-nearest">${nearestHtml}<button type="button" class="use-location-btn" onclick="requestUserLocation()">${btnLabel}</button><a class="maps-link-btn" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Open in Google Maps ↗</a></div></div>`; })()}${parentBrandHtml}${childBrandsHtml}

        ${renderImdbRating(brand)} ${renderMetacriticRating(brand)} <div class="brand-ratings-summary">
            <div class="summary-box">
                <span>${t.globalRating}</span>
                <strong>${formatScore(stats.globalAvg)} / 10</strong>
            </div>
            <div class="summary-box">
                <span>${t.verifiedScore}</span>
                <strong style="color:#00a86b;">${formatScore(stats.verifiedAvg)} / 10</strong>
            </div>
            <div class="summary-box">
                <span>${t.unverifiedScore}</span>
                <strong>${formatScore(stats.unverifiedAvg)} / 10</strong>
            </div>
        </div>

        <div class="add-review-box">
            <h4>${t.writeReview}</h4>
            <textarea id="reviewCommentInput" placeholder="${t.reviewPlaceholder}"></textarea>
            <div class="review-form-controls">
                <div class="form-row">
                    <label for="reviewRatingInput">${t.ratingLabel}</label>
                    <input type="number" id="reviewRatingInput" min="0" max="10" step="0.5" value="8" style="width:76px;">
                    <label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;">
                        <input type="checkbox" id="reviewVerifiedInput" onchange="toggleProofInput()">
                        <span>${t.verifiedCheckbox}</span>
                    </label>
                </div>
                <button type="button" class="submit-review-btn" onclick="submitReview(${brand.id})">${t.postReview}</button>
            </div>
            <div id="reviewProofContainer" class="review-proof-box hidden">
                    <label for="reviewProofInput">Upload proof (receipt, order confirmation, or screenshot — required for Verified)</label>
                    <input type="file" id="reviewProofInput" accept="image/*,.pdf">
                    <p class="review-proof-hint">Your proof will be shown with your review and verified by AI.</p>
                </div>
                <div class="form-error" id="reviewError"></div>
        </div>

        <div class="reviews-section">
            <div class="reviews-toolbar">
                <h3>${t.totalReviews} (${brandReviews.length})</h3>
                <div class="reviews-filters">
                    <button class="filter-pill ${activeReviewFilter === "all" ? "active" : ""}" onclick="setReviewFilter('all')">${t.allFilter}</button>
                    <button class="filter-pill ${activeReviewFilter === "verified" ? "active" : ""}" onclick="setReviewFilter('verified')">${t.verifiedFilter}</button>
                    <select class="reviews-sort-select" onchange="setReviewSort(this.value)">
                        <option value="recent" ${activeReviewSort === "recent" ? "selected" : ""}>${t.sortRecent}</option>
                        <option value="helpful" ${activeReviewSort === "helpful" ? "selected" : ""}>${t.sortHelpful}</option>
                        <option value="highest" ${activeReviewSort === "highest" ? "selected" : ""}>${t.sortHighest}</option>
                        <option value="lowest" ${activeReviewSort === "lowest" ? "selected" : ""}>${t.sortLowest}</option>
                    </select>
                </div>
            </div>
            ${reviewsHtml}
        </div>
    `;
}

function toggleProofInput() {
    const checked = Boolean(document.getElementById("reviewVerifiedInput")?.checked);
    const box = document.getElementById("reviewProofContainer");
    if (box) box.classList.toggle("hidden", !checked);
}
window.toggleProofInput = toggleProofInput;

function compressProofImage(file) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const maxDim = 1200;
                let w = img.width;
                let h = img.height;
                if (w > maxDim || h > maxDim) {
                    const ratio = Math.min(maxDim / w, maxDim / h);
                    w = Math.round(w * ratio);
                    h = Math.round(h * ratio);
                }
                const canvas = document.createElement("canvas");
                canvas.width = w;
                canvas.height = h;
                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, w, h);
                canvas.toBlob((blob) => resolve(blob || file), "image/jpeg", 0.78);
            };
            img.onerror = () => resolve(file);
            img.src = e.target.result;
        };
        reader.onerror = () => resolve(file);
        reader.readAsDataURL(file);
    });
}

function withTimeout(promise, ms, errorMessage) {
    return Promise.race([
        promise,
        new Promise((_, reject) => setTimeout(() => reject(new Error(errorMessage)), ms))
    ]);
}

async function submitReview(brandId) {
    const t = UI_TEXT[currentLang] || UI_TEXT.en;
    const errEl = document.getElementById("reviewError");
    if (errEl) errEl.textContent = "";

    if (!currentUser) {
        showToast(t.loginRequired);
        if (errEl) errEl.textContent = "Please sign in to post a review.";
        openModal("signin");
        return;
    }

    const commentInput = document.getElementById("reviewCommentInput");
    const ratingInput = document.getElementById("reviewRatingInput");
    const verifiedInput = document.getElementById("reviewVerifiedInput");

    const comment = commentInput?.value.trim() || "";
    const rating = parseFloat(ratingInput?.value || "0");
    const isVerified = Boolean(verifiedInput?.checked);

    if (!comment) {
        const errMsg = "Please write a review comment."; if (errEl) errEl.textContent = errMsg; showToast(errMsg);
        return;
    }
    if (isNaN(rating) || rating < 0 || rating > 10) {
        const errMsg = "Rating must be between 0 and 10."; if (errEl) errEl.textContent = errMsg; showToast(errMsg);
        return;
    }

    const proofFile = document.getElementById("reviewProofInput")?.files?.[0];
    if (isVerified && !proofFile) {
        const errMsg = "Please attach a proof image to request a Verified badge."; if (errEl) errEl.textContent = errMsg; showToast(errMsg);
        return;
    }

    const username = currentProfile?.username || currentUser.email?.split("@")[0] || "User"; const submitBtn = document.querySelector(".submit-review-btn"); if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = proofFile ? "Verifying proof..." : "Posting..."; }
    try {
        let proofUrl = "";
        if (proofFile) {
            const isImage = proofFile.type.startsWith("image/");
            const uploadData = isImage ? await Promise.race([compressProofImage(proofFile), new Promise((resolve) => setTimeout(() => resolve(proofFile), 10000))]) : proofFile;
            const ext = isImage ? "jpg" : (proofFile.name.includes(".") ? proofFile.name.split(".").pop() : "bin");
            const contentType = isImage ? "image/jpeg" : (proofFile.type || "application/octet-stream");
            const filePath = `${currentUser.id}/${brandId}_${Date.now()}.${ext}`;
            if (submitBtn) submitBtn.textContent = "Uploading proof...";
            const { error: uploadErr } = await withTimeout(
                supabase.storage
                    .from("review-proofs")
                    .upload(filePath, uploadData, { contentType, upsert: false }),
                15000,
                "Proof upload timed out. Please try again."
            );
            if (uploadErr) {
                const errMsg = "Proof upload failed: " + uploadErr.message; if (errEl) errEl.textContent = errMsg; showToast(errMsg);
                return;
            }
            const { data: pub } = supabase.storage.from("review-proofs").getPublicUrl(filePath);
            proofUrl = pub?.publicUrl || "";
        }
    if (submitBtn) submitBtn.textContent = "Saving review...";
    const { data, error } = await withTimeout(
        supabase
            .from("reviews")
            .insert({
                brand_id: brandId,
                user_id: currentUser.id,
                username,
                rating,
                comment, text: comment,
                is_verified: false,
                ...(proofUrl ? { proof_url: proofUrl } : {}),
                upvotes: 0,
                downvotes: 0
            })
            .select()
            .single(),
        12000,
        "Saving review timed out. Please check your connection or try signing in again."
    );

    if (error) {
        const errMsg = error.message; if (errEl) errEl.textContent = errMsg; showToast(errMsg);
        return;
    }

    if (data) { reviews.unshift(data); commentInput.value = ""; renderCatalog(); renderBrandDetail(brandId); showToast(t.reviewPosted);
        if (proofUrl) {
            try {
                const brand = brands.find(b => Number(b.id) === Number(brandId));
                const { data: aiRes, error: fnErr } = await withTimeout(
                    supabase.functions.invoke("verify-review-proof", {
                        body: {
                            reviewId: data.id,
                            brandName: brand?.name || "",
                            comment,
                            rating,
                            proofUrl
                        }
                    }),
                    15000,
                    "AI verification timed out."
                );
                if (!fnErr && aiRes) {
                    data.is_verified = Boolean(aiRes.verified);
                    if (aiRes.reason) data.ai_reason = aiRes.reason; await supabase.from("reviews").update({ is_verified: Boolean(aiRes.verified), ...(aiRes.reason ? { ai_reason: aiRes.reason } : {}) }).eq("id", data.id); renderCatalog(); renderBrandDetail(brandId);
                    showToast(aiRes.verified ? "Review verified by AI!" : "Proof not validated by AI — posted as Unverified.");
                }
            } catch (aiErr) {
                console.warn("AI verification unavailable:", aiErr);
            }
        }

    }


    } catch (err) { const errMsg = err?.message || "Could not save review."; if (errEl) errEl.textContent = errMsg; showToast(errMsg); return; } finally { const currentBtn = document.querySelector(".submit-review-btn"); if (currentBtn) { currentBtn.disabled = false; currentBtn.textContent = t.postReview; } }
}
window.submitReview = submitReview;

async function voteReview(reviewId, voteType) {
    const t = UI_TEXT[currentLang] || UI_TEXT.en;
    if (!currentUser) {
        showToast(t.loginRequired);
        openModal("signin");
        return;
    }

    const rev = reviews.find(r => r.id === reviewId);
    if (!rev) return;

    const prevVote = userVotes[reviewId] || null;
    let up = rev.upvotes || 0;
    let down = rev.downvotes || 0;

    if (prevVote === "up") up = Math.max(0, up - 1);
    if (prevVote === "down") down = Math.max(0, down - 1);

    if (prevVote === voteType) {
        delete userVotes[reviewId];
        await supabase.from("review_votes").delete().eq("review_id", reviewId).eq("user_id", currentUser.id);
    } else {
        userVotes[reviewId] = voteType;
        if (voteType === "up") up += 1;
        if (voteType === "down") down += 1;
        await supabase.from("review_votes").upsert({
            review_id: reviewId,
            user_id: currentUser.id,
            vote_type: voteType
        });
    }

    rev.upvotes = up;
    rev.downvotes = down;
    await supabase.from("reviews").update({ upvotes: up, downvotes: down }).eq("id", reviewId);

    if (activeDetailBrandId !== null) {
        renderBrandDetail(activeDetailBrandId);
    }
}
window.voteReview = voteReview;
window.deleteReview = deleteReview;
window.requestUserLocation = requestUserLocation;

async function deleteReview(reviewId, brandId) {
if (!currentUser) return;
if (!confirm("Delete your review?")) return;
const { error } = await supabase.from("reviews").delete().eq("id", reviewId).eq("user_id", currentUser.id);
if (error) {
showToast(error.message || "Could not delete review.");
return;
}
reviews = reviews.filter(r => String(r.id) !== String(reviewId));
renderCatalog();
renderBrandDetail(brandId);
showToast("Review deleted.");
}

function updateCategoryCounts() {
    const counts = {
        "All": brands.length,
        "Sports": 0,
        "Fashion": 0,
        "Games": 0,
        "Everyday Life": 0,
        "Books": 0,
        "Technology": 0,
        "Food": 0, "Movies & TV": 0
    };

    brands.forEach(b => {
        if (counts[b.category] !== undefined) {
            counts[b.category] += 1;
        }
    });

    Object.entries(counts).forEach(([cat, count]) => {
        const el = document.getElementById(`count-${cat === "Everyday Life" ? "everyday-life" : cat}`);
        if (el) el.textContent = String(count);
    });
}

function renderCatalog() {
    const grid = document.getElementById("grid");
    const countEl = document.getElementById("result-count");
    const t = UI_TEXT[currentLang] || UI_TEXT.en;
    if (!grid) return;

    let promptBar = document.getElementById("locationPromptBar");
    const activeCountryCode = getActiveUserCountryCode(); const activeCountryName = getCountryName(activeCountryCode); if (currentSort === "closest") {
        if (!promptBar && grid.parentNode) {
            promptBar = document.createElement("div");
            promptBar.id = "locationPromptBar";
            promptBar.className = "location-prompt-bar";
            grid.parentNode.insertBefore(promptBar, grid);
        }
        if (promptBar) {
            promptBar.innerHTML = userCoords ? `<span>Showing nearest physical stores and restaurants in <strong>${escapeHtml(activeCountryName)}</strong>.</span>` : `<span>Showing physical stores and restaurants in <strong>${escapeHtml(activeCountryName)}</strong>. Enable location to find the nearest ones around you.</span><button type="button" class="use-location-btn" onclick="requestUserLocation()">📍 Enable my location</button>`;
        }
    } else if (promptBar) {
        promptBar.remove();
    }

    updateCategoryCounts();

    const foodSubEl = document.getElementById("foodSubcategories");
    if (foodSubEl) foodSubEl.classList.toggle("hidden", activeCategory !== "Food");
    const gamesSubEl = document.getElementById("gamesSubcategories");
    if (gamesSubEl) gamesSubEl.classList.toggle("hidden", activeCategory !== "Games"); const moviesSubEl = document.getElementById("moviesSubcategories"); if (moviesSubEl) moviesSubEl.classList.toggle("hidden", activeCategory !== "Movies & TV");

    let filtered = brands.filter(b => {
        const matchesCat = activeCategory === "All" || b.category === activeCategory;
        const hasSubcats = activeCategory === "Food" || activeCategory === "Games" || activeCategory === "Movies & TV";
        const matchesSub = !hasSubcats || activeSubcategory === "All" || BRAND_SUBCATEGORIES[b.name] === activeSubcategory;
        const q = searchQuery.trim().toLowerCase();
        const desc = getBrandDescription(b).toLowerCase();
        const matchesSearch = !q ||
            b.name.toLowerCase().includes(q) ||
            (b.category || "").toLowerCase().includes(q) ||
            desc.includes(q);
        const matchesNew = currentSort !== "new" || isNewBrand(b.listed_date);
        const matchesClosest = currentSort !== "closest" || (Boolean(PHYSICAL_BRAND_MATCHERS[b.name]) && isBrandAvailableInCountry(b.name, activeCountryCode));
        return matchesCat && matchesSub && matchesSearch && matchesNew && matchesClosest;
    });

    const statsMap = new Map();
    filtered.forEach(b => statsMap.set(b.id, calculateBrandStats(b.id)));

    filtered.sort((a, b) => {
        const sa = statsMap.get(a.id);
        const sb = statsMap.get(b.id);
        switch (currentSort) {
            case "verified-desc":
                return (sb.verifiedAvg ?? -1) - (sa.verifiedAvg ?? -1);
            case "verified-asc":
                return (sa.verifiedAvg ?? 999) - (sb.verifiedAvg ?? 999);
            case "unverified-desc":
                return (sb.unverifiedAvg ?? -1) - (sa.unverifiedAvg ?? -1);
            case "unverified-asc":
                return (sa.unverifiedAvg ?? 999) - (sb.unverifiedAvg ?? 999);
            case "rating-desc":
                return (sb.globalAvg ?? -1) - (sa.globalAvg ?? -1);
            case "rating-asc":
                return (sa.globalAvg ?? 999) - (sb.globalAvg ?? 999);
            case "trending":
                return (b.visits || 0) - (a.visits || 0);
            case "closest":
                if (userCoords) {
                    const na = nearbyLocations[a.name];
                    const nb = nearbyLocations[b.name];
                    if (na && nb) return na.distanceKm - nb.distanceKm;
                    if (na) return -1;
                    if (nb) return 1;
                    return (sb.verifiedAvg ?? sb.globalAvg ?? -1) - (sa.verifiedAvg ?? sa.globalAvg ?? -1);
                }
                return (sb.verifiedAvg ?? sb.globalAvg ?? -1) - (sa.verifiedAvg ?? sa.globalAvg ?? -1);
            case "niche":
                return (a.visits || 0) - (b.visits || 0);
            default:
                return (sb.verifiedAvg ?? sb.globalAvg ?? -1) - (sa.verifiedAvg ?? sa.globalAvg ?? -1);
        }
    });

    if (countEl) {
        countEl.textContent = currentSort === "closest" ? `${filtered.length} ${filtered.length === 1 ? "brand" : "brands"} (${activeCountryName})` : `${filtered.length} ${filtered.length === 1 ? "brand" : "brands"}`;
    }

    if (!filtered.length) {
        grid.innerHTML = `<div class="empty">${t.noBrands}</div>`;
        return;
    }

    const favIds = Array.isArray(currentProfile?.favorites) ? currentProfile.favorites : [];

    grid.innerHTML = filtered.map(brand => {
        const stats = statsMap.get(brand.id);
        const isFav = favIds.includes(brand.id);
        const zoomClass = brand.name === "Patagonia" ? "zoom-framework" : ""; const parentBrand = getParentBrand(brand);
        const bannerSrc = getBannerSrc(brand);
        const tier = getBrandTier(brand); const isPremium = tier === "premium"; const descriptionText = isPremium && brand.longDescription ? brand.longDescription : getBrandDescription(brand); const popularProductHtml = isPremium && brand.popularProduct ? `<div class="premium-product"><img class="premium-product-img" src="${escapeHtml(brand.popularProduct.image)}" alt="${escapeHtml(brand.popularProduct.name)}" loading="lazy"><div class="premium-product-info"><div class="premium-product-title">${escapeHtml(brand.popularProduct.name)}</div><p class="premium-product-desc">${escapeHtml(brand.popularProduct.description)}</p></div></div>` : "";

        return `
            <article class="card case-${tier}" onclick="openBrandDetail(${brand.id})">
                <div>
                    <div class="card-header">
                        <div class="brand-identity">
                            ${renderBrandLogo(brand, "logo")}
                            <div>
                                <div class="brand-name">${brand.name}</div>
                                <div class="brand-category">${t.catNames[brand.category] || brand.category} ${renderOriginBadge(brand)}</div>
                            </div>
                        </div>
                        <div class="card-header-right">
                            <button type="button" class="quick-fav-btn ${isFav ? "active" : ""}" data-brand-id="${brand.id}"
                                onclick="toggleFavorite(${brand.id}, event)" aria-label="Favorite">♥</button>
                            <span class="score">${getCardScoreBadge(stats)}</span>
                        </div>
                    </div>

                    ${bannerSrc ? `
                        <div class="card-banner-box">
                            ${bannerSrc.startsWith("data:image/svg+xml") ? `<img class="card-banner" src="${getLogoSrc(brand)}" alt="${escapeHtml(brand.name)}" loading="lazy" style="width:100%;height:100%;object-fit:contain;padding:12px 24px;" onerror="this.style.display='none';this.insertAdjacentHTML('afterend','<span style=&quot;font-weight:800;font-size:22px;letter-spacing:0.04em;text-align:center;padding:0 20px;color:#0f172a;&quot;>'+this.alt+'</span>');">` : `<img class="card-banner ${zoomClass}" src="${bannerSrc}" alt="${brand.name}" loading="lazy"
                                onerror="this.closest('.card-banner-box').style.display='none';">`} ${parentBrand ? `<div class="parent-brand-badge" title="Owned by ${escapeHtml(parentBrand.name)}"><img src="${getBannerSrc(parentBrand)}" alt="${escapeHtml(parentBrand.name)}" /></div>` : ""}
                        </div>
                    ` : ""}

                    <div class="description-container">
                        <p class="description">${escapeHtml(descriptionText)}</p>${popularProductHtml}${(() => { if (!PHYSICAL_BRAND_MATCHERS[brand.name]) return ""; const loc = nearbyLocations[brand.name]; if (loc) { const dist = loc.distanceKm < 10 ? loc.distanceKm.toFixed(1) : Math.round(loc.distanceKm); const addr = loc.address ? escapeHtml(loc.address) : ""; return `<div class="location-distance-badge">📍 ${dist} km${addr ? " · " + addr : ""}</div>`; } if (isLocating) { return `<div class="location-distance-badge subtle">📍 Locating...</div>`; } return `<a class="location-distance-badge subtle" href="${getGoogleMapsSearchUrl(brand.name)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">📍 Find on Maps</a>`; })()}${renderAvailability(brand)}
                        <div class="metrics">
                            <span>${t.visits}: ${brand.visits || 0}</span>
                            <span>${t.listed}: ${brand.listed_date || ""}</span>
                        </div>
                    </div>
                </div>

                <div class="ratings">
                    <span class="verified-badge">✓ ${t.verifiedScore}: ${formatScore(stats.verifiedAvg)}</span>
                    <span>${t.unverifiedScore}: ${formatScore(stats.unverifiedAvg)}</span>
                    <span class="reviews">${stats.totalCount} ${stats.totalCount === 1 ? "review" : "reviews"}</span>
                </div>
            </article>
        `;
    }).join("");
}

async function fetchInitialData() {
    try {
        const [{ data: brandsData , error: brandsError}, { data: reviewsData, error: reviewsError }] = await Promise.all([
        supabase.from("brands").select("*").order("id", { ascending: true }),
        supabase.from("reviews").select("*").order("created_at", { ascending: false })
    ]);
        if (brandsError || reviewsError) throw brandsError || reviewsError;
    const localVisitTotals = getLocalVisitTotals(); if (Array.isArray(brandsData) && brandsData.length) { const mapped = brandsData.map(b => { const fb = DEFAULT_BRANDS.find(d => d.name && b.name && d.name.trim().toLowerCase() === b.name.trim().toLowerCase()); const raw = b.url || b.website || b.website_url || b.official_url || b.site_url || b.link || (fb ? fb.url : ""); const url = raw && !/^https?:\/\//i.test(raw) ? "https://" + raw : raw; const serverVisits = Number(b.visit_count ?? b.visits ?? fb?.visits ?? 0); const localVisits = Number(localVisitTotals[b.id] || 0); return { ...(fb || {}), ...b, visits: Math.max(serverVisits, localVisits), url: url || "" }; }); const dbNames = new Set(mapped.map(b => (b.name || "").trim().toLowerCase())); brands = [...mapped, ...DEFAULT_BRANDS.filter(d => !dbNames.has((d.name || "").trim().toLowerCase()))]; } else { brands = DEFAULT_BRANDS; }
    reviews = Array.isArray(reviewsData) ? reviewsData : [];
    } catch (err) {
        console.error("Erreur lors du chargement des données Supabase :", err);
        brands = DEFAULT_BRANDS;
        reviews = [];
    } finally {
        renderCatalog();
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    const savedLang = localStorage.getItem("gfm_lang");
    if (savedLang && UI_TEXT[savedLang]) {
        currentLang = savedLang;
    }
    const langSelect = document.getElementById("langSelect");
    if (langSelect) langSelect.value = currentLang;

    document.querySelectorAll(".category-item").forEach(btn => {
        btn.addEventListener("click", () => {
            document.querySelectorAll(".category-item").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.getAttribute("data-category") || "All";
            activeSubcategory = "All";
            document.querySelectorAll(".subcategory-list .subcategory-btn").forEach(b => b.classList.toggle("active", b.getAttribute("data-subcategory") === "All"));
            applyTranslations();
            toggleMobileSidebar(false);
        });
    });

    document.querySelectorAll(".subcategory-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const list = btn.closest(".subcategory-list");
            if (list) list.querySelectorAll(".subcategory-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeSubcategory = btn.getAttribute("data-subcategory") || "All";
            renderCatalog();
            toggleMobileSidebar(false);
        });
    });

    const sortSelect = document.getElementById("sort");
    if (sortSelect) {
        sortSelect.addEventListener("change", () => {
            currentSort = sortSelect.value;
            if (currentSort === "closest" && !userCoords) requestUserLocation();
            renderCatalog();
        });
    }

    const searchInput = document.getElementById("search");
    if (searchInput) {
        searchInput.addEventListener("input", () => {
            searchQuery = searchInput.value;
            renderCatalog();
        });
    }

    document.addEventListener("click", () => {
        const menu = document.getElementById("countryMenu");
        if (menu) menu.classList.remove("open");
    });

    applyTranslations();
    renderCatalog(); await fetchInitialData();

    const { data: { session } } = await supabase.auth.getSession();
    await loadUserSessionData(session?.user || null);

    supabase.auth.onAuthStateChange(async (_event, sessionData) => {
        await loadUserSessionData(sessionData?.user || null);
        renderCatalog();
    });
});

let currentSection = "explore";
function getCurrentTheme() { return localStorage.getItem("gfm_theme") === "dark" ? "dark" : "light"; }
function applyTheme(theme) { const t = theme === "dark" ? "dark" : "light"; document.documentElement.setAttribute("data-theme", t); localStorage.setItem("gfm_theme", t); document.querySelectorAll(".theme-toggle-btn").forEach(btn => { btn.textContent = t === "dark" ? "☀️ Light" : "🌙 Dark"; }); }
function toggleTheme() { const next = getCurrentTheme() === "dark" ? "light" : "dark"; applyTheme(next); if (currentSection === "settings") renderSettingsPage(); }
window.toggleTheme = toggleTheme;
window.applyTheme = applyTheme;
applyTheme(getCurrentTheme());

function switchSection(section) {
    currentSection = section || "explore";

    document.querySelectorAll(".app-nav-tab").forEach(btn => {
        btn.classList.toggle("active", btn.getAttribute("data-section") === currentSection);
    });

    const detailPage = document.getElementById("brandDetailPage");
    if (detailPage) {
        detailPage.classList.remove("active", "open");
        if (typeof closeBrandDetail === "function") {
            try { closeBrandDetail(); } catch (_e) {}
        }
    }

    const landingPage = document.getElementById("landingPage");
    if (currentSection === "home") {
        if (landingPage) {
            landingPage.classList.remove("hidden", "landing-leaving");
            landingPage.scrollTop = 0;
        }
        document.body.classList.add("show-landing");
        return;
    }

    if (landingPage) {
        landingPage.classList.remove("landing-leaving");
    }
    document.body.classList.remove("show-landing");

    const sectionHead = document.querySelector(".section-head");
    const grid = document.getElementById("grid");
    const settingsPage = document.getElementById("settingsPage");

    if (currentSection === "settings") {
        if (sectionHead) sectionHead.style.display = "none";
        if (grid) grid.style.display = "none";
        if (settingsPage) settingsPage.classList.remove("hidden");
        renderSettingsPage();
    } else {
        if (settingsPage) settingsPage.classList.add("hidden");
        if (sectionHead) sectionHead.style.display = "";
        if (grid) grid.style.display = "";
        renderCatalog();
    }

    if (typeof toggleMobileSidebar === "function") {
        toggleMobileSidebar(false);
    }
}

async function setSettingsCountry(code) {
    if (!code) return;
    const normalized = String(code).toLowerCase();
    localStorage.setItem("gfm_detected_country", normalized);
    if (currentProfile && currentUser) {
        try {
            await supabase.from("profiles").update({ country: normalized }).eq("id", currentUser.id);
            currentProfile.country = normalized;
        } catch (err) {
            console.error("Failed to update country:", err);
        }
    }
    renderCatalog();
    renderSettingsPage();
}

function renderSettingsPage() {
    const container = document.getElementById("settingsPageContent");
    if (!container) return;

    const langSelect = document.getElementById("langSelect");
    const activeLang = langSelect ? langSelect.value : (localStorage.getItem("gfm_lang") || "en");
    let langOptionsHtml = "";
    if (langSelect && langSelect.options.length > 0) {
        langOptionsHtml = Array.from(langSelect.options).map(opt => {
            const sel = opt.value === activeLang ? " selected" : "";
            return '<option value="' + escapeHtml(opt.value) + '"' + sel + '>' + escapeHtml(opt.textContent) + '</option>';
        }).join("");
    } else if (Array.isArray(COUNTRY_LANGUAGES)) {
        const uniqueLangs = Array.from(new Set(COUNTRY_LANGUAGES.map(c => c.lang)));
        langOptionsHtml = uniqueLangs.map(l => {
            const sel = l === activeLang ? " selected" : "";
            return '<option value="' + escapeHtml(l) + '"' + sel + '>' + escapeHtml(l.toUpperCase()) + '</option>';
        }).join("");
    }

    const activeCountry = (currentProfile?.country || localStorage.getItem("gfm_detected_country") || "us").toLowerCase();
    const countryOptionsHtml = (Array.isArray(COUNTRY_LANGUAGES) ? COUNTRY_LANGUAGES : []).map(c => {
        const sel = c.code.toLowerCase() === activeCountry ? " selected" : "";
        return '<option value="' + escapeHtml(c.code) + '"' + sel + '>' + escapeHtml(c.name) + ' (' + escapeHtml(c.code.toUpperCase()) + ')</option>';
    }).join("");

    const gpsEnabled = Boolean(userCoords);
    const gpsStatusText = gpsEnabled ? "Location enabled" : "Not enabled";
    const gpsStatusClass = gpsEnabled ? "settings-status enabled" : "settings-status";

    const accountHtml = currentUser
        ? '<div class="settings-row"><span class="settings-label">' + escapeHtml(currentProfile?.username || "Signed in user") + '</span><span class="settings-status enabled">Active</span></div>' +
          '<p class="settings-card-desc">' + escapeHtml(currentUser.email || "") + '</p>' +
          '<button type="button" class="settings-btn danger" onclick="signOutUser().then(() => renderSettingsPage())">Sign Out</button>'
        : '<p class="settings-card-desc">Sign in to save favorite brands, sync your country preference, and leave verified reviews.</p>' +
          '<button type="button" class="settings-btn primary" onclick="openModal()">Sign In / Create Account</button>';

    const brandCount = Array.isArray(brands) && brands.length > 0 ? brands.length : 190;
const isDark = getCurrentTheme() === "dark";
    
    container.innerHTML =
        '<div class="settings-header">' +
            '<h2>Settings</h2>' +
            '<p>Customize your language, country proximity, account, and preferences.</p>' +
        '</div>' +
        '<div class="settings-grid">' +
            '<div class="settings-card"><h3 class="settings-card-title">🎨 Appearance</h3><p class="settings-card-desc">Current theme: <strong>' + (isDark ? 'Dark mode' : 'Light mode') + '</strong></p><button type="button" class="settings-btn" onclick="toggleTheme()">' + (isDark ? 'Switch to Light' : 'Switch to Dark') + '</button></div>' +
            '<div class="settings-card">' +
                '<h3 class="settings-card-title">🌐 Language</h3>' +
                '<p class="settings-card-desc">Choose the display language for Go Find Me.</p>' +
                '<select class="settings-select" aria-label="Language" onchange="changeLanguage(this.value); renderSettingsPage();">' + langOptionsHtml + '</select>' +
            '</div>' +
            '<div class="settings-card">' +
                '<h3 class="settings-card-title">📍 Country &amp; Proximity</h3>' +
                '<p class="settings-card-desc">Select your active country or refresh GPS location for nearby results.</p>' +
                '<select class="settings-select" aria-label="Country" onchange="setSettingsCountry(this.value)">' + countryOptionsHtml + '</select>' +
                '<div class="settings-row">' +
                    '<span class="settings-label">GPS Status</span>' +
                    '<span class="' + gpsStatusClass + '">' + gpsStatusText + '</span>' +
                '</div>' +
                '<button type="button" class="settings-btn" onclick="requestUserLocation(); setTimeout(renderSettingsPage, 1000);">Use / Refresh my location</button>' +
            '</div>' +
            '<div class="settings-card">' +
                '<h3 class="settings-card-title">👤 Account</h3>' +
                accountHtml +
            '</div>' +
            '<div class="settings-card">' +
                '<h3 class="settings-card-title">ℹ️ About &amp; Legal</h3>' +
                '<div class="settings-stats">' + brandCount + ' brands · 8 categories</div>' +
                '<p class="settings-card-desc">Explore ratings, reviews, and fair-use policies on Go Find Me.</p>' +
                '<button type="button" class="settings-btn" onclick="openPrivacyPolicy()">Privacy Policy</button>' +
            '</div>' +
        '</div>';
}

window.switchSection = switchSection;
window.renderSettingsPage = renderSettingsPage;
window.setSettingsCountry = setSettingsCountry;
