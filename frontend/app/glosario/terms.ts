export interface WordForm {
  form: string;
  partOfSpeech: string;
  en: string;
  es: string;
  example: string; // always English
}

export interface GlosarioTerm {
  slug: string;
  category:
    | "git"
    | "debugging"
    | "architecture"
    | "data"
    | "infrastructure"
    | "networking"
    | "security"
    | "programming"
    | "oop"
    | "cs"
    | "general"
    | "testing"
    | "frontend"
    | "backend"
    | "cloud"
    | "agile"
    | "code-review"
    | "docs"
    | "performance"
    | "soft-skills"
    | "symbols"
    | "syntax"
    | "keywords"
    | "code-actions"
    | "data-structures"
    | "algorithms"
    | "quality"
    | "engineering"
    | "distributed-systems"
    | "experimentation";
  related: string[];
  wordForms?: WordForm[];
  en: { word: string; definition: string; example: string };
  es: { word: string; definition: string; example: string };
}

export const TERMS: GlosarioTerm[] = [
  // ── git ──────────────────────────────────────────────────────────────────
  {
    slug: "deploy",
    category: "git",
    related: ["branch", "release", "rollback", "hotfix", "deployment"],
    wordForms: [
      {
        form: "deploy",
        partOfSpeech: "verb (infinitive)",
        en: "To release code to a server or environment",
        es: "Lanzar codigo a un servidor o entorno",
        example: "We need to deploy the fix tonight.",
      },
      {
        form: "deployed",
        partOfSpeech: "past tense",
        en: "Already released to a server",
        es: "Ya lanzado a un servidor",
        example: "The update was deployed at 3am.",
      },
      {
        form: "deploying",
        partOfSpeech: "gerund",
        en: "In the process of releasing",
        es: "En proceso de lanzar",
        example: "We are deploying the new version now.",
      },
      {
        form: "deployment",
        partOfSpeech: "noun",
        en: "The act or result of releasing code",
        es: "El acto o resultado de lanzar codigo",
        example: "The deployment took less than a minute.",
      },
    ],
    en: {
      word: "deploy",
      definition:
        "To release and run code on a server or cloud environment so that users can access it. Deploying moves code from development to production.",
      example: "We need to deploy the hotfix before the end of the day.",
    },
    es: {
      word: "deploy",
      definition:
        "Lanzar y ejecutar codigo en un servidor o entorno en la nube para que los usuarios puedan acceder a el. Hacer un deploy mueve el codigo de desarrollo a produccion.",
      example: "We need to deploy the hotfix before the end of the day.",
    },
  },
  {
    slug: "merge",
    category: "git",
    related: ["branch", "commit", "rebase", "conflict", "pull-request"],
    wordForms: [
      {
        form: "merge",
        partOfSpeech: "verb (infinitive)",
        en: "To combine two branches into one",
        es: "Combinar dos ramas en una",
        example: "Merge the feature branch when the review is approved.",
      },
      {
        form: "merged",
        partOfSpeech: "past tense",
        en: "Already combined into the target branch",
        es: "Ya combinado en la rama destino",
        example: "That pull request was merged yesterday.",
      },
      {
        form: "merging",
        partOfSpeech: "gerund",
        en: "In the process of combining branches",
        es: "En proceso de combinar ramas",
        example: "Merging this branch will cause conflicts.",
      },
    ],
    en: {
      word: "merge",
      definition:
        "To combine the changes from one Git branch into another. Merging is how completed feature branches get integrated into the main codebase.",
      example: "Please merge the feature branch into main after the review.",
    },
    es: {
      word: "merge",
      definition:
        "Combinar los cambios de una rama de Git en otra. El merge es la forma en que las ramas de funcionalidades completadas se integran en el codigo base principal.",
      example: "Please merge the feature branch into main after the review.",
    },
  },
  {
    slug: "commit",
    category: "git",
    related: ["branch", "merge", "repository", "squash", "diff"],
    wordForms: [
      {
        form: "commit",
        partOfSpeech: "verb (infinitive)",
        en: "To save a snapshot of changes to the repository",
        es: "Guardar una instantanea de cambios en el repositorio",
        example: "Commit your changes before switching branches.",
      },
      {
        form: "committed",
        partOfSpeech: "past tense",
        en: "Already saved to the repository history",
        es: "Ya guardado en el historial del repositorio",
        example: "Those changes were committed two hours ago.",
      },
      {
        form: "committing",
        partOfSpeech: "gerund",
        en: "In the process of saving a snapshot",
        es: "En proceso de guardar una instantanea",
        example: "Committing often makes it easier to revert mistakes.",
      },
    ],
    en: {
      word: "commit",
      definition:
        "A snapshot of changes saved to a Git repository. Each commit records who made the change, when, and a short description of what changed.",
      example: "Write a clear commit message so others can understand what changed.",
    },
    es: {
      word: "commit",
      definition:
        "Una instantanea de cambios guardada en un repositorio de Git. Cada commit registra quien hizo el cambio, cuando y una breve descripcion de lo que cambio.",
      example: "Write a clear commit message so others can understand what changed.",
    },
  },
  {
    slug: "repository",
    category: "git",
    related: ["commit", "branch", "clone", "fork", "merge"],
    en: {
      word: "repository",
      definition:
        "A storage location for a project's code and its full history of changes. Repositories can be local (on your machine) or remote (on GitHub, GitLab, etc.).",
      example: "Clone the repository to get a local copy of the project.",
    },
    es: {
      word: "repository",
      definition:
        "Un lugar de almacenamiento para el codigo de un proyecto y su historial completo de cambios. Los repositorios pueden ser locales (en tu maquina) o remotos (en GitHub, GitLab, etc.).",
      example: "Clone the repository to get a local copy of the project.",
    },
  },
  {
    slug: "branch",
    category: "git",
    related: ["merge", "commit", "checkout", "rebase", "deploy"],
    wordForms: [
      {
        form: "branch",
        partOfSpeech: "noun",
        en: "An independent line of development in a repository",
        es: "Una linea de desarrollo independiente en un repositorio",
        example: "Create a branch for each new feature.",
      },
      {
        form: "branch",
        partOfSpeech: "verb (infinitive)",
        en: "To create a new independent line of development",
        es: "Crear una nueva linea de desarrollo independiente",
        example: "Branch off main before starting your work.",
      },
      {
        form: "branched",
        partOfSpeech: "past tense",
        en: "Already split off from another branch",
        es: "Ya separado de otra rama",
        example: "We branched from main three days ago.",
      },
    ],
    en: {
      word: "branch",
      definition:
        "An independent line of development in a Git repository. Branches let developers work on features or bug fixes in isolation without affecting the main codebase.",
      example: "Create a new branch for each feature you work on.",
    },
    es: {
      word: "branch",
      definition:
        "Una linea de desarrollo independiente en un repositorio de Git. Las ramas permiten a los desarrolladores trabajar en funcionalidades o correcciones de errores de forma aislada sin afectar el codigo principal.",
      example: "Create a new branch for each feature you work on.",
    },
  },
  {
    slug: "fork",
    category: "git",
    related: ["repository", "clone", "merge", "branch", "commit"],
    wordForms: [
      {
        form: "fork",
        partOfSpeech: "verb (infinitive)",
        en: "To copy a repository under your own account to modify independently",
        es: "Copiar un repositorio bajo tu propia cuenta para modificarlo de forma independiente",
        example: "Fork the repo and send a pull request with your changes.",
      },
      {
        form: "forked",
        partOfSpeech: "past tense",
        en: "Already copied as an independent repository",
        es: "Ya copiado como repositorio independiente",
        example: "She forked the project and added a new authentication module.",
      },
      {
        form: "forking",
        partOfSpeech: "gerund",
        en: "In the process of creating an independent copy",
        es: "En proceso de crear una copia independiente",
        example: "Forking is the standard workflow for open-source contributions.",
      },
    ],
    en: {
      word: "fork",
      definition:
        "A personal copy of someone else's repository on your account. Forking lets you experiment with changes without affecting the original project, and is the standard way to contribute to open-source.",
      example: "Fork the repository, make your changes, and open a pull request.",
    },
    es: {
      word: "fork",
      definition:
        "Una copia personal del repositorio de otra persona en tu cuenta. El fork te permite experimentar con cambios sin afectar el proyecto original, y es la forma estandar de contribuir al open source.",
      example: "Fork the repository, make your changes, and open a pull request.",
    },
  },
  {
    slug: "clone",
    category: "git",
    related: ["repository", "fork", "commit", "branch", "checkout"],
    wordForms: [
      {
        form: "clone",
        partOfSpeech: "verb (infinitive)",
        en: "To download a full copy of a remote repository to your machine",
        es: "Descargar una copia completa de un repositorio remoto a tu maquina",
        example: "Clone the repo to start working locally.",
      },
      {
        form: "cloned",
        partOfSpeech: "past tense",
        en: "Already downloaded as a local copy",
        es: "Ya descargado como copia local",
        example: "I cloned the project and ran the tests.",
      },
      {
        form: "cloning",
        partOfSpeech: "gerund",
        en: "In the process of downloading a repository",
        es: "En proceso de descargar un repositorio",
        example: "Cloning large repositories can take a few minutes.",
      },
    ],
    en: {
      word: "clone",
      definition:
        "To copy a remote Git repository to your local machine. Cloning downloads the entire history and files so you can work offline.",
      example: "Run git clone to get a local copy of the project.",
    },
    es: {
      word: "clone",
      definition:
        "Copiar un repositorio remoto de Git a tu maquina local. El clone descarga el historial completo y los archivos para que puedas trabajar sin conexion.",
      example: "Run git clone to get a local copy of the project.",
    },
  },
  {
    slug: "checkout",
    category: "git",
    related: ["branch", "commit", "stash", "merge", "rebase"],
    wordForms: [
      {
        form: "checkout",
        partOfSpeech: "verb (infinitive)",
        en: "To switch to a different branch or restore files",
        es: "Cambiar a otra rama o restaurar archivos",
        example: "Checkout the feature branch before you start coding.",
      },
      {
        form: "checked out",
        partOfSpeech: "past tense",
        en: "Already switched to a different branch",
        es: "Ya cambiado a otra rama",
        example: "I checked out the release branch to test the build.",
      },
    ],
    en: {
      word: "checkout",
      definition:
        "A Git command that switches your working directory to a different branch or restores specific files. In modern Git, the switch command is the preferred alternative for changing branches.",
      example: "Use git checkout to switch between branches.",
    },
    es: {
      word: "checkout",
      definition:
        "Un comando de Git que cambia tu directorio de trabajo a una rama diferente o restaura archivos especificos. En Git moderno, el comando switch es la alternativa preferida para cambiar de rama.",
      example: "Use git checkout to switch between branches.",
    },
  },
  {
    slug: "rebase",
    category: "git",
    related: ["merge", "commit", "branch", "squash", "conflict"],
    wordForms: [
      {
        form: "rebase",
        partOfSpeech: "verb (infinitive)",
        en: "To move or replay commits onto a different base commit",
        es: "Mover o reproducir commits sobre un commit base diferente",
        example: "Rebase your branch on main to get the latest changes.",
      },
      {
        form: "rebased",
        partOfSpeech: "past tense",
        en: "Already replayed on top of a new base",
        es: "Ya reproducido sobre una nueva base",
        example: "I rebased my branch and resolved the conflicts.",
      },
      {
        form: "rebasing",
        partOfSpeech: "gerund",
        en: "In the process of replaying commits",
        es: "En proceso de reproducir commits",
        example: "Rebasing rewrites history so be careful on shared branches.",
      },
    ],
    en: {
      word: "rebase",
      definition:
        "A Git operation that moves your commits onto a different starting point. Rebasing creates a linear history and is an alternative to merging.",
      example: "Rebase your branch on main before opening the pull request.",
    },
    es: {
      word: "rebase",
      definition:
        "Una operacion de Git que mueve tus commits a un punto de inicio diferente. El rebase crea un historial lineal y es una alternativa al merge.",
      example: "Rebase your branch on main before opening the pull request.",
    },
  },
  {
    slug: "squash",
    category: "git",
    related: ["commit", "rebase", "merge", "branch", "diff"],
    wordForms: [
      {
        form: "squash",
        partOfSpeech: "verb (infinitive)",
        en: "To combine multiple commits into a single commit",
        es: "Combinar multiples commits en uno solo",
        example: "Squash your commits before merging to keep history clean.",
      },
      {
        form: "squashed",
        partOfSpeech: "past tense",
        en: "Already combined into fewer commits",
        es: "Ya combinado en menos commits",
        example: "The pull request was squashed and merged.",
      },
    ],
    en: {
      word: "squash",
      definition:
        "To combine multiple Git commits into a single one. Squashing cleans up the commit history before merging a branch.",
      example: "Squash the WIP commits before merging so the history stays clean.",
    },
    es: {
      word: "squash",
      definition:
        "Combinar multiples commits de Git en uno solo. El squash limpia el historial de commits antes de hacer un merge de una rama.",
      example: "Squash the WIP commits before merging so the history stays clean.",
    },
  },
  {
    slug: "stash",
    category: "git",
    related: ["branch", "commit", "checkout", "diff", "merge"],
    wordForms: [
      {
        form: "stash",
        partOfSpeech: "verb (infinitive)",
        en: "To temporarily save uncommitted changes without committing them",
        es: "Guardar temporalmente cambios no confirmados sin hacer un commit",
        example: "Stash your changes before switching branches.",
      },
      {
        form: "stashed",
        partOfSpeech: "past tense",
        en: "Already saved to the stash",
        es: "Ya guardado en el stash",
        example: "I stashed my work in progress and switched to the hotfix branch.",
      },
      {
        form: "stashing",
        partOfSpeech: "gerund",
        en: "In the process of temporarily saving changes",
        es: "En proceso de guardar cambios temporalmente",
        example: "Stashing lets you context-switch without losing your work.",
      },
    ],
    en: {
      word: "stash",
      definition:
        "A Git feature that temporarily shelves changes you have made to your working directory. You can stash work in progress, switch branches, and come back to your changes later.",
      example: "Use git stash to save your work before switching to the hotfix branch.",
    },
    es: {
      word: "stash",
      definition:
        "Una funcion de Git que guarda temporalmente los cambios que has hecho en tu directorio de trabajo. Puedes hacer stash del trabajo en progreso, cambiar de rama y volver a tus cambios despues.",
      example: "Use git stash to save your work before switching to the hotfix branch.",
    },
  },
  {
    slug: "conflict",
    category: "git",
    related: ["merge", "rebase", "diff", "branch", "commit"],
    en: {
      word: "conflict",
      definition:
        "A situation where two branches have changed the same part of a file in different ways, and Git cannot automatically merge them. Conflicts must be resolved manually.",
      example: "There is a merge conflict in the login component that you need to resolve.",
    },
    es: {
      word: "conflict",
      definition:
        "Una situacion donde dos ramas han cambiado la misma parte de un archivo de formas diferentes y Git no puede fusionarlas automaticamente. Los conflictos deben resolverse manualmente.",
      example: "There is a merge conflict in the login component that you need to resolve.",
    },
  },
  {
    slug: "diff",
    category: "git",
    related: ["commit", "patch", "merge", "branch", "conflict"],
    en: {
      word: "diff",
      definition:
        "A comparison showing the differences between two versions of a file or between two commits. A diff shows lines added (in green) and removed (in red).",
      example: "Review the diff before approving the pull request.",
    },
    es: {
      word: "diff",
      definition:
        "Una comparacion que muestra las diferencias entre dos versiones de un archivo o entre dos commits. Un diff muestra las lineas agregadas (en verde) y eliminadas (en rojo).",
      example: "Review the diff before approving the pull request.",
    },
  },
  {
    slug: "patch",
    category: "git",
    related: ["diff", "commit", "hotfix", "release", "bug"],
    wordForms: [
      {
        form: "patch",
        partOfSpeech: "noun",
        en: "A file containing a set of changes to be applied to code",
        es: "Un archivo que contiene un conjunto de cambios para aplicar al codigo",
        example: "Apply the patch file to fix the security vulnerability.",
      },
      {
        form: "patch",
        partOfSpeech: "verb (infinitive)",
        en: "To apply a fix or update to software",
        es: "Aplicar una correccion o actualizacion al software",
        example: "We need to patch the server this weekend.",
      },
      {
        form: "patched",
        partOfSpeech: "past tense",
        en: "Already fixed or updated",
        es: "Ya corregido o actualizado",
        example: "The vulnerability was patched in version 2.1.3.",
      },
    ],
    en: {
      word: "patch",
      definition:
        "A small fix or update applied to software. In Git, a patch is also a file that contains a set of diffs that can be applied to another repository.",
      example: "The security patch was released as an emergency update.",
    },
    es: {
      word: "patch",
      definition:
        "Una pequena correccion o actualizacion aplicada al software. En Git, un patch tambien es un archivo que contiene un conjunto de diffs que se pueden aplicar a otro repositorio.",
      example: "The security patch was released as an emergency update.",
    },
  },
  {
    slug: "release",
    category: "git",
    related: ["deploy", "deployment", "hotfix", "rollback", "branch"],
    wordForms: [
      {
        form: "release",
        partOfSpeech: "noun",
        en: "A versioned distribution of software made available to users",
        es: "Una distribucion versionada de software disponible para usuarios",
        example: "The v2.0 release ships next Friday.",
      },
      {
        form: "release",
        partOfSpeech: "verb (infinitive)",
        en: "To make a new version of software available",
        es: "Hacer disponible una nueva version del software",
        example: "We will release the feature after QA signs off.",
      },
      {
        form: "released",
        partOfSpeech: "past tense",
        en: "Already made available to users",
        es: "Ya disponible para los usuarios",
        example: "Version 3.0 was released last Tuesday.",
      },
    ],
    en: {
      word: "release",
      definition:
        "A versioned distribution of software that is made available to users. Releases are typically tagged in Git and may include release notes listing what changed.",
      example: "The new release includes three bug fixes and one new feature.",
    },
    es: {
      word: "release",
      definition:
        "Una distribucion versionada de software que se pone a disposicion de los usuarios. Los releases tipicamente estan etiquetados en Git y pueden incluir notas de lanzamiento con los cambios.",
      example: "The new release includes three bug fixes and one new feature.",
    },
  },
  {
    slug: "rollback",
    category: "git",
    related: ["deploy", "release", "hotfix", "commit", "deployment"],
    wordForms: [
      {
        form: "rollback",
        partOfSpeech: "noun",
        en: "The act of reverting to a previous working version",
        es: "El acto de revertir a una version anterior que funcionaba",
        example: "We did a rollback after the deploy broke the API.",
      },
      {
        form: "roll back",
        partOfSpeech: "verb (phrasal)",
        en: "To revert to a previous version of the software",
        es: "Revertir a una version anterior del software",
        example: "We need to roll back to the last stable release.",
      },
      {
        form: "rolled back",
        partOfSpeech: "past tense",
        en: "Already reverted to a previous version",
        es: "Ya revertido a una version anterior",
        example: "The deployment was rolled back within five minutes.",
      },
    ],
    en: {
      word: "rollback",
      definition:
        "The process of reverting an application to a previous working version after a failed deployment. A rollback is the emergency procedure when a release causes problems in production.",
      example: "We had to do a rollback after the deploy broke the checkout flow.",
    },
    es: {
      word: "rollback",
      definition:
        "El proceso de revertir una aplicacion a una version anterior que funcionaba despues de un deploy fallido. Un rollback es el procedimiento de emergencia cuando un release causa problemas en produccion.",
      example: "We had to do a rollback after the deploy broke the checkout flow.",
    },
  },
  {
    slug: "hotfix",
    category: "git",
    related: ["bug", "deploy", "release", "rollback", "patch"],
    en: {
      word: "hotfix",
      definition:
        "An urgent fix made directly to a production release without going through the normal development cycle. Hotfixes address critical bugs that cannot wait for the next scheduled release.",
      example: "We shipped a hotfix at midnight to fix the payment processing error.",
    },
    es: {
      word: "hotfix",
      definition:
        "Una correccion urgente hecha directamente a una version en produccion sin pasar por el ciclo de desarrollo normal. Los hotfixes corrigen bugs criticos que no pueden esperar al siguiente release programado.",
      example: "We shipped a hotfix at midnight to fix the payment processing error.",
    },
  },
  {
    slug: "deployment",
    category: "git",
    related: ["deploy", "release", "rollback", "container", "kubernetes"],
    en: {
      word: "deployment",
      definition:
        "The act or result of releasing software to a server or environment. A deployment can refer to the process itself, or to a running instance of an application in a specific environment.",
      example: "The deployment to staging failed because of a missing environment variable.",
    },
    es: {
      word: "deployment",
      definition:
        "El acto o resultado de lanzar software a un servidor o entorno. Un deployment puede referirse al proceso en si, o a una instancia en ejecucion de una aplicacion en un entorno especifico.",
      example: "The deployment to staging failed because of a missing environment variable.",
    },
  },
  {
    slug: "amend",
    category: "git",
    related: ["commit", "rebase", "squash", "diff", "stash"],
    wordForms: [
      {
        form: "amend",
        partOfSpeech: "verb (infinitive)",
        en: "To modify the most recent commit",
        es: "Modificar el commit mas reciente",
        example: "You can amend the last commit to fix a typo.",
      },
      {
        form: "amended",
        partOfSpeech: "past tense",
        en: "Already modified the last commit",
        es: "Ya modificado el ultimo commit",
        example: "She amended the commit before pushing.",
      },
      {
        form: "amending",
        partOfSpeech: "gerund",
        en: "In the process of modifying the last commit",
        es: "En proceso de modificar el ultimo commit",
        example: "Amending a pushed commit will rewrite history.",
      },
    ],
    en: {
      word: "amend",
      definition:
        "To modify the most recent commit, changing its message, author, or content. Amending rewrites the last commit in place rather than creating a new one. Avoid amending commits that have already been pushed to a shared branch.",
      example: "Run git commit --amend to fix a typo in your last commit message.",
    },
    es: {
      word: "amend",
      definition:
        "Modificar el commit mas reciente, cambiando su mensaje, autor o contenido. Hacer un amend reescribe el ultimo commit en lugar de crear uno nuevo. Evita hacer amend en commits que ya se subieron a una rama compartida.",
      example: "Run git commit --amend to fix a typo in your last commit message.",
    },
  },
  {
    slug: "cherry-pick",
    category: "git",
    related: ["commit", "branch", "merge", "rebase", "patch"],
    wordForms: [
      {
        form: "cherry-pick",
        partOfSpeech: "verb (infinitive)",
        en: "To apply a specific commit onto another branch",
        es: "Aplicar un commit especifico a otra rama",
        example: "Cherry-pick the fix instead of merging the whole branch.",
      },
      {
        form: "cherry-picked",
        partOfSpeech: "past tense",
        en: "Already applied a specific commit to another branch",
        es: "Ya aplicado un commit especifico a otra rama",
        example: "The patch was cherry-picked into the release branch.",
      },
      {
        form: "cherry-picking",
        partOfSpeech: "gerund",
        en: "In the process of applying a specific commit",
        es: "En proceso de aplicar un commit especifico",
        example: "Cherry-picking is useful for backporting bug fixes.",
      },
    ],
    en: {
      word: "cherry-pick",
      definition:
        "To apply a specific commit from one branch onto another, without merging the entire branch. Useful for backporting a bug fix to an older release without pulling in unrelated changes.",
      example: "We cherry-picked the security fix onto the release branch.",
    },
    es: {
      word: "cherry-pick",
      definition:
        "Aplicar un commit especifico de una rama a otra, sin fusionar la rama completa. Util cuando quieres un cambio concreto sin traer todos los demas commits de esa rama.",
      example: "We cherry-picked the security fix onto the release branch.",
    },
  },
  {
    slug: "commit-message",
    category: "git",
    related: ["commit", "diff", "squash", "amend", "repository"],
    en: {
      word: "commit message",
      definition:
        "The short text description attached to a commit that explains what changed and why. A good commit message makes the project history easy to read and helps teammates understand your intent without reading the diff.",
      example: "Write a clear commit message so your teammates understand what the change does.",
    },
    es: {
      word: "commit message",
      definition:
        "El texto corto adjunto a un commit que explica que cambio y por que. Un buen commit message hace que el historial del proyecto sea facil de leer y ayuda a los companeros a entender la intencion sin leer el diff.",
      example: "Write a clear commit message so your teammates understand what the change does.",
    },
  },
  {
    slug: "detached-head",
    category: "git",
    related: ["checkout", "commit", "branch", "rebase", "tag"],
    en: {
      word: "detached HEAD",
      definition:
        "A Git state where HEAD points directly to a commit instead of to a branch. Any commits made in this state are not attached to a branch and can be lost if you switch away without creating a new branch first.",
      example: "You are in detached HEAD state after checking out a specific tag.",
    },
    es: {
      word: "detached HEAD",
      definition:
        "Un estado de Git donde HEAD apunta directamente a un commit en lugar de a una rama. Los commits creados en este estado no estan asociados a una rama y pueden perderse si cambias de contexto sin crear una rama nueva primero.",
      example: "You are in detached HEAD state after checking out a specific tag.",
    },
  },
  {
    slug: "origin",
    category: "git",
    related: ["remote", "push", "pull", "fork", "upstream"],
    en: {
      word: "origin",
      definition:
        "The default name Git gives to the remote repository a project was cloned from. When you run git push or git pull without specifying a remote, Git uses origin by default.",
      example: "Run git push origin main to push your changes to the default remote.",
    },
    es: {
      word: "origin",
      definition:
        "El nombre por defecto que Git le da al repositorio remoto del que se clono el proyecto. Cuando ejecutas git push o git pull sin especificar un remoto, Git usa origin por defecto.",
      example: "Run git push origin main to push your changes to the default remote.",
    },
  },
  {
    slug: "pull",
    category: "git",
    related: ["push", "merge", "remote", "origin", "upstream"],
    wordForms: [
      {
        form: "pull",
        partOfSpeech: "verb (infinitive)",
        en: "To fetch and merge remote changes into the current branch",
        es: "Obtener y fusionar cambios remotos en la rama actual",
        example: "Pull the latest changes before you start coding.",
      },
      {
        form: "pulled",
        partOfSpeech: "past tense",
        en: "Already fetched and merged remote changes",
        es: "Ya obtenidos y fusionados los cambios remotos",
        example: "I pulled the changes and ran the tests.",
      },
      {
        form: "pulling",
        partOfSpeech: "gerund",
        en: "In the process of fetching and merging remote changes",
        es: "En proceso de obtener y fusionar cambios remotos",
        example: "Pulling takes longer when there are many new commits.",
      },
    ],
    en: {
      word: "pull",
      definition:
        "To fetch changes from a remote repository and merge them into the current branch. git pull is shorthand for running git fetch followed by git merge. Pull regularly to avoid large merge conflicts.",
      example: "Pull the latest changes before you start working to avoid conflicts.",
    },
    es: {
      word: "pull",
      definition:
        "Obtener cambios de un repositorio remoto y fusionarlos en la rama actual. git pull es una combinacion de git fetch seguido de git merge. Hacer pull con frecuencia evita conflictos grandes.",
      example: "Pull the latest changes before you start working to avoid conflicts.",
    },
  },
  {
    slug: "push",
    category: "git",
    related: ["pull", "remote", "origin", "branch", "commit"],
    wordForms: [
      {
        form: "push",
        partOfSpeech: "verb (infinitive)",
        en: "To upload local commits to a remote repository",
        es: "Subir commits locales a un repositorio remoto",
        example: "Push your branch when you are ready for review.",
      },
      {
        form: "pushed",
        partOfSpeech: "past tense",
        en: "Already uploaded commits to the remote",
        es: "Ya subidos los commits al remoto",
        example: "I pushed the fix five minutes ago.",
      },
      {
        form: "pushing",
        partOfSpeech: "gerund",
        en: "In the process of uploading commits to the remote",
        es: "En proceso de subir commits al remoto",
        example: "Pushing to main directly is not allowed in this repo.",
      },
    ],
    en: {
      word: "push",
      definition:
        "To upload local commits to a remote repository. Pushing makes your changes visible to teammates and can trigger CI/CD pipelines. Avoid force-pushing to shared branches as it rewrites history for everyone.",
      example: "Push your branch and open a pull request when you are ready for review.",
    },
    es: {
      word: "push",
      definition:
        "Subir commits locales a un repositorio remoto. Hacer push hace que tus cambios sean visibles para el equipo y puede activar los pipelines de CI/CD. Evita el force push en ramas compartidas, ya que reescribe el historial para todos.",
      example: "Push your branch and open a pull request when you are ready for review.",
    },
  },
  {
    slug: "remote",
    category: "git",
    related: ["origin", "push", "pull", "fork", "upstream"],
    en: {
      word: "remote",
      definition:
        "A version of a Git repository hosted on a server such as GitHub or GitLab. Remotes allow multiple developers to share and synchronize code. A project can have multiple remotes; the most common is called origin.",
      example: "Add a remote to connect your local repository to the one on GitHub.",
    },
    es: {
      word: "remote",
      definition:
        "Una version de un repositorio Git alojada en un servidor como GitHub o GitLab. Los remotos permiten que varios desarrolladores compartan y sincronicen codigo. Un proyecto puede tener multiples remotos; el mas comun se llama origin.",
      example: "Add a remote to connect your local repository to the one on GitHub.",
    },
  },
  {
    slug: "tag",
    category: "git",
    related: ["release", "commit", "branch", "deployment", "hotfix"],
    wordForms: [
      {
        form: "tag",
        partOfSpeech: "verb (infinitive)",
        en: "To mark a specific commit with a name",
        es: "Marcar un commit especifico con un nombre",
        example: "Tag the commit when you cut a release.",
      },
      {
        form: "tagged",
        partOfSpeech: "past tense",
        en: "Already marked with a tag",
        es: "Ya marcado con un tag",
        example: "We tagged v2.0 after the deployment was confirmed.",
      },
      {
        form: "tagging",
        partOfSpeech: "gerund",
        en: "In the process of marking a commit with a name",
        es: "En proceso de marcar un commit con un nombre",
        example: "Tagging triggers the release pipeline automatically.",
      },
    ],
    en: {
      word: "tag",
      definition:
        "A named pointer to a specific commit, typically used to mark a release version. Unlike branches, tags do not move when new commits are added. Tags are often used in CI/CD pipelines to trigger deployments.",
      example: "We tag every production release so we can roll back to any version.",
    },
    es: {
      word: "tag",
      definition:
        "Un puntero con nombre a un commit especifico, usado tipicamente para marcar una version de lanzamiento. A diferencia de las ramas, los tags no se mueven cuando se agregan nuevos commits. Los tags se usan frecuentemente en pipelines de CI/CD para activar despliegues.",
      example: "We tag every production release so we can roll back to any version.",
    },
  },
  {
    slug: "upstream",
    category: "git",
    related: ["remote", "origin", "fork", "pull", "push"],
    en: {
      word: "upstream",
      definition:
        "The original repository that a fork was created from, or the remote branch that a local branch tracks. Keeping your fork in sync with upstream ensures you are building on the latest code from the source project.",
      example: "Add the original repo as upstream so you can pull the latest changes into your fork.",
    },
    es: {
      word: "upstream",
      definition:
        "El repositorio original del que se creo un fork, o la rama remota que sigue una rama local. Mantener tu fork sincronizado con upstream asegura que estas construyendo sobre el codigo mas reciente del proyecto fuente.",
      example: "Add the original repo as upstream so you can pull the latest changes into your fork.",
    },
  },

  // ── debugging ────────────────────────────────────────────────────────────
  {
    slug: "crash",
    category: "debugging",
    related: ["bug", "exception", "stacktrace", "runtime", "error"],
    en: {
      word: "crash",
      definition:
        "A sudden, unexpected failure of a program that causes it to stop running. A crash can result from an unhandled exception, a segmentation fault, or running out of memory.",
      example: "The app crashes when you submit the form with an empty email field.",
    },
    es: {
      word: "crash",
      definition:
        "Un fallo repentino e inesperado de un programa que hace que deje de ejecutarse. Un crash puede ser el resultado de una excepcion no manejada, un segmentation fault o quedarse sin memoria.",
      example: "The app crashes when you submit the form with an empty email field.",
    },
  },
  {
    slug: "error",
    category: "debugging",
    related: ["bug", "exception", "stacktrace", "warning", "crash"],
    en: {
      word: "error",
      definition:
        "A problem in code that prevents it from running correctly. Errors can be syntax errors (caught before execution), runtime errors (during execution), or logic errors (wrong output with no crash).",
      example: "Fix the type error before running the tests.",
    },
    es: {
      word: "error",
      definition:
        "Un problema en el codigo que impide que se ejecute correctamente. Los errores pueden ser errores de sintaxis (detectados antes de la ejecucion), errores de runtime (durante la ejecucion) o errores logicos (salida incorrecta sin crash).",
      example: "Fix the type error before running the tests.",
    },
  },
  {
    slug: "fail",
    category: "debugging",
    related: ["error", "bug", "crash", "exception", "failure"],
    wordForms: [
      {
        form: "fail",
        partOfSpeech: "verb (infinitive)",
        en: "To not work correctly or to not succeed",
        es: "No funcionar correctamente o no tener exito",
        example: "The test will fail if the API returns a 500 error.",
      },
      {
        form: "failed",
        partOfSpeech: "past tense",
        en: "Did not work correctly",
        es: "No funciono correctamente",
        example: "The deployment failed because of a missing environment variable.",
      },
      {
        form: "failing",
        partOfSpeech: "gerund",
        en: "Not working correctly or not succeeding",
        es: "No funcionando correctamente o sin tener exito",
        example: "Two tests are failing after the refactor.",
      },
    ],
    en: {
      word: "fail",
      definition:
        "To not work as expected or to not complete successfully. Tests fail when the output does not match the expected result. Deployments fail when there is a configuration error or a dependency is missing.",
      example: "The build will fail if any test fails.",
    },
    es: {
      word: "fail",
      definition:
        "No funcionar como se esperaba o no completarse con exito. Los tests fallan cuando la salida no coincide con el resultado esperado. Los deployments fallan cuando hay un error de configuracion o falta una dependencia.",
      example: "The build will fail if any test fails.",
    },
  },
  {
    slug: "failure",
    category: "debugging",
    related: ["fail", "error", "bug", "crash", "root-cause"],
    en: {
      word: "failure",
      definition:
        "The state or event of something not working correctly. A failure can refer to a test failure, a system failure, or a deployment failure. Understanding a failure requires finding its root cause.",
      example: "Investigate the failure before rolling back.",
    },
    es: {
      word: "failure",
      definition:
        "El estado o evento de algo que no funciona correctamente. Un failure puede referirse a un fallo de test, un fallo del sistema o un fallo de deployment. Entender un failure requiere encontrar su causa raiz.",
      example: "Investigate the failure before rolling back.",
    },
  },
  {
    slug: "fix",
    category: "debugging",
    related: ["bug", "error", "debug", "hotfix", "patch"],
    wordForms: [
      {
        form: "fix",
        partOfSpeech: "verb (infinitive)",
        en: "To correct a bug or error",
        es: "Corregir un bug o error",
        example: "I need to fix the null reference error before the release.",
      },
      {
        form: "fixed",
        partOfSpeech: "past tense",
        en: "Already corrected",
        es: "Ya corregido",
        example: "The bug was fixed in the last commit.",
      },
      {
        form: "fixing",
        partOfSpeech: "gerund",
        en: "In the process of correcting a bug or error",
        es: "En proceso de corregir un bug o error",
        example: "I am fixing the authentication issue right now.",
      },
    ],
    en: {
      word: "fix",
      definition:
        "To correct a bug, error, or broken behavior in code. A fix resolves a specific problem and is typically delivered as a commit, patch, or hotfix.",
      example: "Push the fix and redeploy so users can log in again.",
    },
    es: {
      word: "fix",
      definition:
        "Corregir un bug, error o comportamiento roto en el codigo. Un fix resuelve un problema especifico y se entrega tipicamente como un commit, patch o hotfix.",
      example: "Push the fix and redeploy so users can log in again.",
    },
  },
  {
    slug: "reproduce",
    category: "debugging",
    related: ["bug", "debug", "root-cause", "error", "stacktrace"],
    wordForms: [
      {
        form: "reproduce",
        partOfSpeech: "verb (infinitive)",
        en: "To make a bug happen again consistently",
        es: "Hacer que un bug ocurra de nuevo de forma consistente",
        example: "Can you reproduce the bug with a simple test case?",
      },
      {
        form: "reproduced",
        partOfSpeech: "past tense",
        en: "Successfully made the bug happen again",
        es: "Logrado hacer que el bug ocurra de nuevo",
        example: "I reproduced the crash with a minimal example.",
      },
      {
        form: "reproducing",
        partOfSpeech: "gerund",
        en: "In the process of making a bug happen again",
        es: "En proceso de hacer que un bug ocurra de nuevo",
        example: "Reproducing the issue is the first step in debugging it.",
      },
    ],
    en: {
      word: "reproduce",
      definition:
        "To make a bug or error occur again in a controlled way. Reproducing a bug is the first step in debugging: if you cannot reproduce it, you cannot confirm you have fixed it.",
      example: "Share the steps to reproduce the bug so the team can investigate.",
    },
    es: {
      word: "reproduce",
      definition:
        "Hacer que un bug o error ocurra de nuevo de forma controlada. Reproducir un bug es el primer paso del debugging: si no puedes reproducirlo, no puedes confirmar que lo has solucionado.",
      example: "Share the steps to reproduce the bug so the team can investigate.",
    },
  },
  {
    slug: "root-cause",
    category: "debugging",
    related: ["bug", "debug", "failure", "reproduce", "error"],
    en: {
      word: "root cause",
      definition:
        "The underlying, fundamental reason a bug or failure occurred. Fixing a symptom without addressing the root cause means the problem will likely reappear. Root cause analysis (RCA) is a structured approach to finding it.",
      example: "The root cause of the outage was a misconfigured load balancer, not the application code.",
    },
    es: {
      word: "root cause",
      definition:
        "La razon fundamental y subyacente por la que ocurrio un bug o fallo. Corregir un sintoma sin resolver la causa raiz significa que el problema probablemente volvera a aparecer. El analisis de causa raiz (RCA) es un enfoque estructurado para encontrarla.",
      example: "The root cause of the outage was a misconfigured load balancer, not the application code.",
    },
  },
  {
    slug: "warning",
    category: "debugging",
    related: ["error", "log", "exception", "debug", "bug"],
    en: {
      word: "warning",
      definition:
        "A message indicating that something might be wrong or could cause problems, but does not stop the program from running. Warnings should not be ignored because they often point to real issues.",
      example: "The compiler warning about unused variables should be fixed before the code review.",
    },
    es: {
      word: "warning",
      definition:
        "Un mensaje que indica que algo podria estar mal o podria causar problemas, pero no impide que el programa se ejecute. Las advertencias no deben ignorarse porque a menudo senalan problemas reales.",
      example: "The compiler warning about unused variables should be fixed before the code review.",
    },
  },
  {
    slug: "bug",
    category: "debugging",
    related: ["debug", "exception", "stacktrace", "hotfix", "breakpoint"],
    en: {
      word: "bug",
      definition:
        "An error or flaw in software that causes it to behave in an unintended or incorrect way. The term has been used since at least the 1940s.",
      example: "There is a bug in the login form that lets users log in with an empty password.",
    },
    es: {
      word: "bug",
      definition:
        "Un error o defecto en el software que hace que se comporte de manera no deseada o incorrecta. El termino se usa desde por lo menos los anos 1940.",
      example:
        "There is a bug in the login form that lets users log in with an empty password.",
    },
  },
  {
    slug: "debug",
    category: "debugging",
    related: ["bug", "breakpoint", "stacktrace", "log", "exception"],
    wordForms: [
      {
        form: "debug",
        partOfSpeech: "verb (infinitive)",
        en: "To find and fix errors in code",
        es: "Encontrar y corregir errores en el codigo",
        example: "I need to debug the authentication flow.",
      },
      {
        form: "debugged",
        partOfSpeech: "past tense",
        en: "Already found and fixed the error",
        es: "Ya encontrado y corregido el error",
        example: "The issue was debugged and fixed in an hour.",
      },
      {
        form: "debugging",
        partOfSpeech: "gerund",
        en: "In the process of finding and fixing errors",
        es: "En proceso de encontrar y corregir errores",
        example: "Debugging distributed systems is much harder than local debugging.",
      },
      {
        form: "debugger",
        partOfSpeech: "noun",
        en: "A tool that helps you find and fix errors by stepping through code",
        es: "Una herramienta que ayuda a encontrar y corregir errores ejecutando el codigo paso a paso",
        example: "Attach the debugger and set a breakpoint on line 42.",
      },
    ],
    en: {
      word: "debug",
      definition:
        "To identify, analyze, and fix errors in code. Debugging involves reproducing a bug, understanding its cause, and making the necessary code changes to correct it.",
      example: "I spent the afternoon debugging the async data-fetching logic.",
    },
    es: {
      word: "debug",
      definition:
        "Identificar, analizar y corregir errores en el codigo. El debugging implica reproducir un bug, entender su causa y hacer los cambios necesarios para corregirlo.",
      example: "I spent the afternoon debugging the async data-fetching logic.",
    },
  },
  {
    slug: "breakpoint",
    category: "debugging",
    related: ["debug", "debugger", "stacktrace", "runtime", "exception"],
    en: {
      word: "breakpoint",
      definition:
        "A marker placed in code that pauses execution at that line when running in a debugger. Breakpoints let you inspect the program's state at a specific moment.",
      example: "Set a breakpoint on the line where the null pointer exception occurs.",
    },
    es: {
      word: "breakpoint",
      definition:
        "Un marcador colocado en el codigo que pausa la ejecucion en esa linea cuando se corre en un debugger. Los breakpoints te permiten inspeccionar el estado del programa en un momento especifico.",
      example: "Set a breakpoint on the line where the null pointer exception occurs.",
    },
  },
  {
    slug: "exception",
    category: "debugging",
    related: ["bug", "stacktrace", "runtime", "debug", "log"],
    en: {
      word: "exception",
      definition:
        "An event that occurs during program execution that disrupts the normal flow of instructions. Exceptions are typically caused by errors and must be caught and handled.",
      example: "The code throws an exception if the user ID is null.",
    },
    es: {
      word: "exception",
      definition:
        "Un evento que ocurre durante la ejecucion de un programa que interrumpe el flujo normal de instrucciones. Las excepciones generalmente son causadas por errores y deben ser capturadas y gestionadas.",
      example: "The code throws an exception if the user ID is null.",
    },
  },
  {
    slug: "stacktrace",
    category: "debugging",
    related: ["exception", "debug", "bug", "runtime", "log"],
    en: {
      word: "stacktrace",
      definition:
        "A report of the active stack frames at the moment an exception is thrown. A stacktrace shows you the call chain that led to the error so you can find where it originated.",
      example: "Paste the full stacktrace into the bug report so we can reproduce the error.",
    },
    es: {
      word: "stacktrace",
      definition:
        "Un informe de los frames de la pila activos en el momento en que se lanza una excepcion. Un stacktrace muestra la cadena de llamadas que llevo al error para que puedas encontrar donde se origino.",
      example: "Paste the full stacktrace into the bug report so we can reproduce the error.",
    },
  },
  {
    slug: "log",
    category: "debugging",
    related: ["logging", "debug", "stacktrace", "exception", "profiler"],
    wordForms: [
      {
        form: "log",
        partOfSpeech: "noun",
        en: "A recorded message or event produced by a running application",
        es: "Un mensaje o evento registrado producido por una aplicacion en ejecucion",
        example: "Check the server logs for the error message.",
      },
      {
        form: "log",
        partOfSpeech: "verb (infinitive)",
        en: "To record a message or event for later inspection",
        es: "Registrar un mensaje o evento para inspeccion posterior",
        example: "Log the request body so we can debug the issue.",
      },
      {
        form: "logged",
        partOfSpeech: "past tense",
        en: "Already recorded as a log entry",
        es: "Ya registrado como entrada de log",
        example: "The error was logged but never alerted.",
      },
      {
        form: "logging",
        partOfSpeech: "gerund",
        en: "The practice of recording messages from a running application",
        es: "La practica de registrar mensajes de una aplicacion en ejecucion",
        example: "Logging every request adds latency, so log selectively.",
      },
    ],
    en: {
      word: "log",
      definition:
        "A recorded entry of an event that happened in an application. Logs are used to monitor behavior, diagnose problems, and trace the sequence of events that led to an error.",
      example: "Add a log statement to see the value of the variable at runtime.",
    },
    es: {
      word: "log",
      definition:
        "Una entrada registrada de un evento que ocurrio en una aplicacion. Los logs se usan para monitorear el comportamiento, diagnosticar problemas y rastrear la secuencia de eventos que llevo a un error.",
      example: "Add a log statement to see the value of the variable at runtime.",
    },
  },
  {
    slug: "logging",
    category: "debugging",
    related: ["log", "debug", "profiler", "monitoring", "stacktrace"],
    en: {
      word: "logging",
      definition:
        "The practice of recording events, errors, and other messages from a running application. Good logging makes it much easier to diagnose problems in production.",
      example: "We use structured logging with JSON so the logs are easy to parse and filter.",
    },
    es: {
      word: "logging",
      definition:
        "La practica de registrar eventos, errores y otros mensajes de una aplicacion en ejecucion. Un buen logging hace que sea mucho mas facil diagnosticar problemas en produccion.",
      example: "We use structured logging with JSON so the logs are easy to parse and filter.",
    },
  },
  {
    slug: "profiler",
    category: "debugging",
    related: ["debug", "log", "runtime", "performance", "stacktrace"],
    en: {
      word: "profiler",
      definition:
        "A tool that measures a program's performance by recording how much time and memory each function uses. Profilers help you find performance bottlenecks.",
      example: "Run the profiler to find out which function is causing the slowdown.",
    },
    es: {
      word: "profiler",
      definition:
        "Una herramienta que mide el rendimiento de un programa registrando cuanto tiempo y memoria usa cada funcion. Los profilers ayudan a encontrar cuellos de botella de rendimiento.",
      example: "Run the profiler to find out which function is causing the slowdown.",
    },
  },
  {
    slug: "runtime",
    category: "debugging",
    related: ["exception", "debug", "stacktrace", "compiler", "process"],
    en: {
      word: "runtime",
      definition:
        "The period when a program is executing. Runtime errors occur while the program is running, as opposed to compile-time errors which are caught before execution. The runtime can also refer to the environment in which code executes.",
      example: "The null pointer exception only appears at runtime, not during compilation.",
    },
    es: {
      word: "runtime",
      definition:
        "El periodo en que un programa se esta ejecutando. Los errores de runtime ocurren mientras el programa corre, a diferencia de los errores de compilacion que se detectan antes de la ejecucion. El runtime tambien puede referirse al entorno en el que se ejecuta el codigo.",
      example: "The null pointer exception only appears at runtime, not during compilation.",
    },
  },

  // ── architecture ─────────────────────────────────────────────────────────
  {
    slug: "architecture",
    category: "architecture",
    related: ["microservice", "monolith", "layer", "api", "service"],
    en: {
      word: "architecture",
      definition:
        "The high-level structure of a software system: how it is organized into components, how those components communicate, and what trade-offs were made. Common architectures include monolith, microservices, and serverless.",
      example: "The team chose a microservices architecture to allow independent deployments.",
    },
    es: {
      word: "architecture",
      definition:
        "La estructura de alto nivel de un sistema de software: como esta organizado en componentes, como se comunican esos componentes y que compromisos se tomaron. Las arquitecturas comunes incluyen monolito, microservicios y serverless.",
      example: "The team chose a microservices architecture to allow independent deployments.",
    },
  },
  {
    slug: "layer",
    category: "architecture",
    related: ["architecture", "middleware", "api", "service", "abstraction"],
    en: {
      word: "layer",
      definition:
        "A logical separation of concerns in a system. Common layers in web applications include the presentation layer (UI), business logic layer, and data layer. Layers communicate through defined interfaces.",
      example: "Keep database access in the data layer, not scattered across the business logic.",
    },
    es: {
      word: "layer",
      definition:
        "Una separacion logica de responsabilidades en un sistema. Las capas comunes en aplicaciones web incluyen la capa de presentacion (UI), la capa de logica de negocio y la capa de datos. Las capas se comunican a traves de interfaces definidas.",
      example: "Keep database access in the data layer, not scattered across the business logic.",
    },
  },
  {
    slug: "microservice",
    category: "architecture",
    related: ["monolith", "service", "api", "container", "architecture"],
    en: {
      word: "microservice",
      definition:
        "A small, independently deployable service that does one thing and communicates with other services over a network. Microservices allow teams to develop, deploy, and scale parts of a system independently.",
      example: "The notification system is a separate microservice so it can be updated without touching the core API.",
    },
    es: {
      word: "microservice",
      definition:
        "Un servicio pequeno y desplegable de forma independiente que hace una sola cosa y se comunica con otros servicios a traves de una red. Los microservicios permiten a los equipos desarrollar, desplegar y escalar partes de un sistema de forma independiente.",
      example: "The notification system is a separate microservice so it can be updated without touching the core API.",
    },
  },
  {
    slug: "monolith",
    category: "architecture",
    related: ["microservice", "architecture", "service", "legacy", "refactor"],
    en: {
      word: "monolith",
      definition:
        "A software application where all components are part of a single deployable unit. Monoliths are simpler to develop and test initially but can become hard to scale and maintain as they grow.",
      example: "We started with a monolith and are now splitting it into microservices.",
    },
    es: {
      word: "monolith",
      definition:
        "Una aplicacion de software donde todos los componentes forman parte de una sola unidad desplegable. Los monolitos son mas simples de desarrollar y probar inicialmente pero pueden volverse dificiles de escalar y mantener a medida que crecen.",
      example: "We started with a monolith and are now splitting it into microservices.",
    },
  },
  {
    slug: "service",
    category: "architecture",
    related: ["microservice", "api", "server", "middleware", "architecture"],
    en: {
      word: "service",
      definition:
        "A self-contained piece of software that provides specific functionality, accessible by other parts of the system through an API or message queue. In object-oriented code, a service class encapsulates business logic.",
      example: "The email service handles all outgoing notifications across the application.",
    },
    es: {
      word: "service",
      definition:
        "Una pieza de software autocontenida que proporciona funcionalidad especifica, accesible por otras partes del sistema a traves de una API o cola de mensajes. En codigo orientado a objetos, una clase de servicio encapsula la logica de negocio.",
      example: "The email service handles all outgoing notifications across the application.",
    },
  },
  {
    slug: "service-mesh",
    category: "architecture",
    related: ["microservice", "kubernetes", "proxy", "architecture", "container"],
    en: {
      word: "service mesh",
      definition:
        "An infrastructure layer that manages communication between microservices. A service mesh handles load balancing, service discovery, encryption, and observability without requiring changes to application code.",
      example: "The service mesh routes traffic between services and retries failed requests automatically.",
    },
    es: {
      word: "service mesh",
      definition:
        "Una capa de infraestructura que gestiona la comunicacion entre microservicios. Un service mesh se encarga del balanceo de carga, el descubrimiento de servicios, el cifrado y la observabilidad sin requerir cambios en el codigo de la aplicacion.",
      example: "The service mesh routes traffic between services and retries failed requests automatically.",
    },
  },
  {
    slug: "wrapper",
    category: "architecture",
    related: ["library", "api", "middleware", "module", "abstraction"],
    en: {
      word: "wrapper",
      definition:
        "A piece of code that surrounds another component or API to add functionality, simplify its interface, or adapt it to a different usage pattern. Wrappers are a common way to hide complexity.",
      example: "We wrote a wrapper around the third-party SDK to make it easier to test.",
    },
    es: {
      word: "wrapper",
      definition:
        "Un fragmento de codigo que rodea otro componente o API para agregar funcionalidad, simplificar su interfaz o adaptarlo a un patron de uso diferente. Los wrappers son una forma comun de ocultar complejidad.",
      example: "We wrote a wrapper around the third-party SDK to make it easier to test.",
    },
  },
  {
    slug: "api",
    category: "architecture",
    related: ["rest", "graphql", "sdk", "json", "authentication"],
    en: {
      word: "API",
      definition:
        "Application Programming Interface. A defined set of rules that lets one software component communicate with another. APIs define what requests can be made, what format they use, and what responses to expect.",
      example: "The frontend calls the backend API to fetch the user's profile data.",
    },
    es: {
      word: "API",
      definition:
        "Application Programming Interface (Interfaz de Programacion de Aplicaciones). Un conjunto definido de reglas que permite que un componente de software se comunique con otro. Las APIs definen que solicitudes se pueden hacer, en que formato y que respuestas esperar.",
      example: "The frontend calls the backend API to fetch the user's profile data.",
    },
  },
  {
    slug: "sdk",
    category: "architecture",
    related: ["api", "library", "framework", "package", "dependency"],
    en: {
      word: "SDK",
      definition:
        "Software Development Kit. A collection of tools, libraries, and documentation that developers use to build applications for a specific platform or service. SDKs make it easier to integrate with a product.",
      example: "Use the Stripe SDK instead of calling the API directly to simplify payment integration.",
    },
    es: {
      word: "SDK",
      definition:
        "Software Development Kit (Kit de Desarrollo de Software). Una coleccion de herramientas, librerias y documentacion que los desarrolladores usan para crear aplicaciones para una plataforma o servicio especifico. Los SDKs facilitan la integracion con un producto.",
      example:
        "Use the Stripe SDK instead of calling the API directly to simplify payment integration.",
    },
  },
  {
    slug: "framework",
    category: "architecture",
    related: ["library", "dependency", "package", "module", "sdk"],
    en: {
      word: "framework",
      definition:
        "A pre-built software structure that provides a foundation and set of conventions for building applications. Unlike a library, a framework controls the overall flow and you fill in the specific behavior.",
      example: "The team chose Next.js as the framework for the new frontend.",
    },
    es: {
      word: "framework",
      definition:
        "Una estructura de software preconstructida que proporciona una base y un conjunto de convenciones para construir aplicaciones. A diferencia de una libreria, un framework controla el flujo general y tu rellenas el comportamiento especifico.",
      example: "The team chose Next.js as the framework for the new frontend.",
    },
  },
  {
    slug: "library",
    category: "architecture",
    related: ["framework", "package", "dependency", "module", "sdk"],
    en: {
      word: "library",
      definition:
        "A collection of reusable code that you can call from your own application. Unlike a framework, a library gives you tools and you remain in control of the program flow.",
      example: "We use the date-fns library to handle date formatting.",
    },
    es: {
      word: "library",
      definition:
        "Una coleccion de codigo reutilizable que puedes llamar desde tu propia aplicacion. A diferencia de un framework, una libreria te da herramientas y tu permaneces en control del flujo del programa.",
      example: "We use the date-fns library to handle date formatting.",
    },
  },
  {
    slug: "dependency",
    category: "architecture",
    related: ["package", "library", "module", "framework", "sdk"],
    en: {
      word: "dependency",
      definition:
        "An external package or library that your project relies on. Dependencies are listed in package.json (JavaScript), requirements.txt (Python), or similar files and are installed by a package manager.",
      example: "Update your dependencies before running the tests.",
    },
    es: {
      word: "dependency",
      definition:
        "Un paquete o libreria externa de la que depende tu proyecto. Las dependencias se listan en package.json (JavaScript), requirements.txt (Python) o archivos similares y las instala un gestor de paquetes.",
      example: "Update your dependencies before running the tests.",
    },
  },
  {
    slug: "package",
    category: "architecture",
    related: ["dependency", "library", "module", "framework", "sdk"],
    en: {
      word: "package",
      definition:
        "A bundle of code, usually with a name and version, that can be published to a registry (npm, PyPI) and installed in other projects. A package can contain one or more modules.",
      example: "Install the package with npm install and import it in your code.",
    },
    es: {
      word: "package",
      definition:
        "Un conjunto de codigo, generalmente con un nombre y version, que puede publicarse en un registro (npm, PyPI) e instalarse en otros proyectos. Un paquete puede contener uno o mas modulos.",
      example: "Install the package with npm install and import it in your code.",
    },
  },
  {
    slug: "module",
    category: "architecture",
    related: ["package", "library", "dependency", "framework", "interface"],
    en: {
      word: "module",
      definition:
        "A self-contained unit of code that groups related functionality together. Modules can be imported and exported between files, and they help keep codebases organized.",
      example: "Import the authentication module and call its login function.",
    },
    es: {
      word: "module",
      definition:
        "Una unidad de codigo autocontenida que agrupa funcionalidades relacionadas. Los modulos pueden importarse y exportarse entre archivos, y ayudan a mantener el codigo organizado.",
      example: "Import the authentication module and call its login function.",
    },
  },
  {
    slug: "plugin",
    category: "architecture",
    related: ["framework", "library", "module", "middleware", "package"],
    en: {
      word: "plugin",
      definition:
        "A software component that adds a specific feature to an existing application without modifying its core. Plugins follow the extension points defined by the host application.",
      example: "Install the ESLint plugin to get linting support in your editor.",
    },
    es: {
      word: "plugin",
      definition:
        "Un componente de software que agrega una funcion especifica a una aplicacion existente sin modificar su nucleo. Los plugins siguen los puntos de extension definidos por la aplicacion host.",
      example: "Install the ESLint plugin to get linting support in your editor.",
    },
  },
  {
    slug: "middleware",
    category: "architecture",
    related: ["api", "framework", "module", "plugin", "rest"],
    en: {
      word: "middleware",
      definition:
        "Software that sits between two systems or layers and processes requests before they reach their destination. In web frameworks, middleware functions can authenticate, log, or transform requests.",
      example: "The authentication middleware checks the JWT token before the request reaches the route handler.",
    },
    es: {
      word: "middleware",
      definition:
        "Software que se situa entre dos sistemas o capas y procesa solicitudes antes de que lleguen a su destino. En frameworks web, las funciones middleware pueden autenticar, registrar o transformar solicitudes.",
      example:
        "The authentication middleware checks the JWT token before the request reaches the route handler.",
    },
  },

  // ── data ─────────────────────────────────────────────────────────────────
  {
    slug: "column",
    category: "data",
    related: ["table", "row", "schema", "database", "index"],
    en: {
      word: "column",
      definition:
        "A vertical field in a database table that holds values of a specific type for every row. Each column has a name and a data type (such as integer, text, or timestamp).",
      example: "Add a created_at column to the users table to track when accounts were created.",
    },
    es: {
      word: "column",
      definition:
        "Un campo vertical en una tabla de base de datos que contiene valores de un tipo especifico para cada fila. Cada columna tiene un nombre y un tipo de dato (como entero, texto o timestamp).",
      example: "Add a created_at column to the users table to track when accounts were created.",
    },
  },
  {
    slug: "document",
    category: "data",
    related: ["nosql", "database", "schema", "json", "record"],
    en: {
      word: "document",
      definition:
        "In NoSQL databases like MongoDB, a document is a single record stored as a JSON-like object with key-value pairs. Documents can have nested fields and do not need to share the same structure.",
      example: "Each user is stored as a document in the users collection.",
    },
    es: {
      word: "document",
      definition:
        "En bases de datos NoSQL como MongoDB, un documento es un registro almacenado como un objeto similar a JSON con pares clave-valor. Los documentos pueden tener campos anidados y no necesitan compartir la misma estructura.",
      example: "Each user is stored as a document in the users collection.",
    },
  },
  {
    slug: "migration",
    category: "data",
    related: ["schema", "database", "sql", "table", "column"],
    en: {
      word: "migration",
      definition:
        "A versioned script that changes the database schema: adding or removing tables, columns, or indexes. Migrations allow schema changes to be tracked in version control and applied consistently across environments.",
      example: "Run the migration to add the new column before deploying the application update.",
    },
    es: {
      word: "migration",
      definition:
        "Un script versionado que cambia el schema de la base de datos: agregando o eliminando tablas, columnas o indices. Las migraciones permiten que los cambios de schema se rastreen en control de versiones y se apliquen de forma consistente en todos los entornos.",
      example: "Run the migration to add the new column before deploying the application update.",
    },
  },
  {
    slug: "nosql",
    category: "data",
    related: ["database", "document", "relational-database", "schema", "json"],
    en: {
      word: "NoSQL",
      definition:
        "A category of databases that do not use the traditional relational table model. NoSQL databases store data as documents, key-value pairs, graphs, or wide columns. They are often chosen for flexibility or scale.",
      example: "We use a NoSQL database to store user events because the schema changes frequently.",
    },
    es: {
      word: "NoSQL",
      definition:
        "Una categoria de bases de datos que no usan el modelo relacional de tablas tradicional. Las bases de datos NoSQL almacenan datos como documentos, pares clave-valor, grafos o columnas anchas. Se eligen frecuentemente por su flexibilidad o escala.",
      example: "We use a NoSQL database to store user events because the schema changes frequently.",
    },
  },
  {
    slug: "record",
    category: "data",
    related: ["row", "table", "database", "schema", "query"],
    en: {
      word: "record",
      definition:
        "A single entry in a database table or dataset. In relational databases, a record corresponds to a row. The term is used broadly to mean any single stored unit of data.",
      example: "The query returned 500 records matching the filter.",
    },
    es: {
      word: "record",
      definition:
        "Una sola entrada en una tabla de base de datos o conjunto de datos. En bases de datos relacionales, un record corresponde a una fila. El termino se usa de forma amplia para referirse a cualquier unidad de datos almacenada.",
      example: "The query returned 500 records matching the filter.",
    },
  },
  {
    slug: "relational-database",
    category: "data",
    related: ["database", "sql", "table", "schema", "nosql"],
    en: {
      word: "relational database",
      definition:
        "A database that organizes data into tables of rows and columns, with relationships between tables defined by foreign keys. SQL is the standard language for querying relational databases. Examples: PostgreSQL, MySQL, SQLite.",
      example: "We use a relational database to store orders and products with foreign key constraints.",
    },
    es: {
      word: "relational database",
      definition:
        "Una base de datos que organiza los datos en tablas de filas y columnas, con relaciones entre tablas definidas por claves foraneas. SQL es el lenguaje estandar para consultar bases de datos relacionales. Ejemplos: PostgreSQL, MySQL, SQLite.",
      example: "We use a relational database to store orders and products with foreign key constraints.",
    },
  },
  {
    slug: "row",
    category: "data",
    related: ["column", "table", "record", "database", "query"],
    en: {
      word: "row",
      definition:
        "A horizontal entry in a database table representing a single record. Each row contains one value per column. A table with 1,000 rows has 1,000 records.",
      example: "The UPDATE query modified three rows in the orders table.",
    },
    es: {
      word: "row",
      definition:
        "Una entrada horizontal en una tabla de base de datos que representa un solo registro. Cada fila contiene un valor por columna. Una tabla con 1.000 filas tiene 1.000 registros.",
      example: "The UPDATE query modified three rows in the orders table.",
    },
  },
  {
    slug: "sql",
    category: "data",
    related: ["database", "query", "relational-database", "schema", "table"],
    en: {
      word: "SQL",
      definition:
        "Structured Query Language. The standard language for interacting with relational databases. SQL lets you create tables, insert data, query records, update values, and delete rows using declarative statements.",
      example: "Write a SQL query to find all users who signed up in the last 30 days.",
    },
    es: {
      word: "SQL",
      definition:
        "Structured Query Language (Lenguaje de Consulta Estructurado). El lenguaje estandar para interactuar con bases de datos relacionales. SQL permite crear tablas, insertar datos, consultar registros, actualizar valores y borrar filas usando sentencias declarativas.",
      example: "Write a SQL query to find all users who signed up in the last 30 days.",
    },
  },
  {
    slug: "table",
    category: "data",
    related: ["row", "column", "schema", "database", "sql"],
    en: {
      word: "table",
      definition:
        "A structured collection of data organized in rows and columns in a relational database. Each table represents one entity type (such as users, orders, or products). Tables are related to each other through foreign keys.",
      example: "Create a separate table for tags and join it to the posts table.",
    },
    es: {
      word: "table",
      definition:
        "Una coleccion estructurada de datos organizada en filas y columnas en una base de datos relacional. Cada tabla representa un tipo de entidad (como usuarios, pedidos o productos). Las tablas se relacionan entre si mediante claves foraneas.",
      example: "Create a separate table for tags and join it to the posts table.",
    },
  },
  {
    slug: "transaction",
    category: "data",
    related: ["database", "sql", "query", "rollback", "schema"],
    en: {
      word: "transaction",
      definition:
        "A sequence of database operations that are executed as a single unit. Either all operations succeed (commit) or none of them take effect (rollback). Transactions ensure data consistency when multiple changes must happen together.",
      example: "Wrap the payment and inventory update in a transaction so neither change is saved if one fails.",
    },
    es: {
      word: "transaction",
      definition:
        "Una secuencia de operaciones de base de datos que se ejecutan como una sola unidad. O todas las operaciones tienen exito (commit) o ninguna tiene efecto (rollback). Las transacciones garantizan la consistencia de los datos cuando varios cambios deben ocurrir juntos.",
      example: "Wrap the payment and inventory update in a transaction so neither change is saved if one fails.",
    },
  },
  {
    slug: "database",
    category: "data",
    related: ["schema", "query", "index", "cache", "sql"],
    en: {
      word: "database",
      definition:
        "An organized collection of structured data stored electronically. Databases are managed by database management systems (DBMS) and accessed via query languages like SQL.",
      example: "The user data is stored in a PostgreSQL database.",
    },
    es: {
      word: "database",
      definition:
        "Una coleccion organizada de datos estructurados almacenados electronicamente. Las bases de datos son administradas por sistemas de gestion de bases de datos (DBMS) y se accede a ellas mediante lenguajes de consulta como SQL.",
      example: "The user data is stored in a PostgreSQL database.",
    },
  },
  {
    slug: "schema",
    category: "data",
    related: ["database", "query", "index", "json", "yaml"],
    en: {
      word: "schema",
      definition:
        "The formal definition of the structure of a database or data format. A database schema defines tables, columns, data types, and relationships. A JSON schema defines the expected shape of a JSON object.",
      example: "Update the database schema to add the new column before running the migration.",
    },
    es: {
      word: "schema",
      definition:
        "La definicion formal de la estructura de una base de datos o formato de datos. Un schema de base de datos define tablas, columnas, tipos de datos y relaciones. Un JSON schema define la forma esperada de un objeto JSON.",
      example: "Update the database schema to add the new column before running the migration.",
    },
  },
  {
    slug: "query",
    category: "data",
    related: ["database", "schema", "index", "cache", "api"],
    wordForms: [
      {
        form: "query",
        partOfSpeech: "noun",
        en: "A request for data from a database",
        es: "Una solicitud de datos a una base de datos",
        example: "That query takes two seconds to run on the production database.",
      },
      {
        form: "query",
        partOfSpeech: "verb (infinitive)",
        en: "To request data from a database",
        es: "Solicitar datos a una base de datos",
        example: "Query the users table to find accounts created this week.",
      },
      {
        form: "queried",
        partOfSpeech: "past tense",
        en: "Already requested from the database",
        es: "Ya solicitado a la base de datos",
        example: "We queried the database and got 10,000 results.",
      },
    ],
    en: {
      word: "query",
      definition:
        "A request for data from a database, usually written in SQL. A query specifies what data you want to retrieve, filter, or aggregate.",
      example: "Optimize the slow query by adding an index on the email column.",
    },
    es: {
      word: "query",
      definition:
        "Una solicitud de datos a una base de datos, generalmente escrita en SQL. Una query especifica que datos quieres recuperar, filtrar o agregar.",
      example: "Optimize the slow query by adding an index on the email column.",
    },
  },
  {
    slug: "index",
    category: "data",
    related: ["database", "query", "schema", "cache", "performance"],
    wordForms: [
      {
        form: "index",
        partOfSpeech: "noun",
        en: "A data structure that speeds up lookups in a database",
        es: "Una estructura de datos que acelera las busquedas en una base de datos",
        example: "Add an index on the email column to speed up login queries.",
      },
      {
        form: "index",
        partOfSpeech: "verb (infinitive)",
        en: "To create an index on a database column",
        es: "Crear un indice en una columna de base de datos",
        example: "Index the foreign key columns for better join performance.",
      },
      {
        form: "indexed",
        partOfSpeech: "past tense",
        en: "Already has an index defined",
        es: "Ya tiene un indice definido",
        example: "The column is indexed so the query runs in milliseconds.",
      },
    ],
    en: {
      word: "index",
      definition:
        "A data structure that improves the speed of data retrieval operations in a database. Indexes trade additional storage space and slower writes for much faster reads on the indexed columns.",
      example: "Add an index on the email column to speed up the login query.",
    },
    es: {
      word: "index",
      definition:
        "Una estructura de datos que mejora la velocidad de las operaciones de recuperacion de datos en una base de datos. Los indices intercambian espacio de almacenamiento adicional y escrituras mas lentas por lecturas mucho mas rapidas en las columnas indexadas.",
      example: "Add an index on the email column to speed up the login query.",
    },
  },
  {
    slug: "cache",
    category: "data",
    related: ["database", "query", "performance", "redis", "api"],
    wordForms: [
      {
        form: "cache",
        partOfSpeech: "noun",
        en: "A storage layer that holds frequently accessed data for fast retrieval",
        es: "Una capa de almacenamiento que guarda datos de acceso frecuente para recuperacion rapida",
        example: "The response is served from the cache if it is less than five minutes old.",
      },
      {
        form: "cache",
        partOfSpeech: "verb (infinitive)",
        en: "To store data in a cache for fast future access",
        es: "Almacenar datos en un cache para acceso futuro rapido",
        example: "Cache the API response to avoid hitting the database on every request.",
      },
      {
        form: "cached",
        partOfSpeech: "past tense",
        en: "Already stored in a cache",
        es: "Ya almacenado en un cache",
        example: "The user profile is cached for 10 minutes.",
      },
      {
        form: "caching",
        partOfSpeech: "gerund",
        en: "The practice of storing data for fast future retrieval",
        es: "La practica de almacenar datos para una recuperacion futura rapida",
        example: "Caching reduces database load significantly.",
      },
    ],
    en: {
      word: "cache",
      definition:
        "A storage layer that holds copies of frequently accessed data so that future requests for that data are served faster. Caches reduce the load on databases and APIs.",
      example: "Invalidate the cache after updating the user profile so the stale data is not served.",
    },
    es: {
      word: "cache",
      definition:
        "Una capa de almacenamiento que guarda copias de datos de acceso frecuente para que las solicitudes futuras se atiendan mas rapido. Los caches reducen la carga sobre bases de datos y APIs.",
      example:
        "Invalidate the cache after updating the user profile so the stale data is not served.",
    },
  },
  {
    slug: "queue",
    category: "data-structures",
    related: ["process", "thread", "server", "api", "async"],
    en: {
      word: "queue",
      definition:
        "A data structure or service that holds tasks or messages in order until they can be processed. Queues decouple producers from consumers and allow work to be distributed across workers.",
      example: "Send the email via a queue so the API response is not delayed while the email is being sent.",
    },
    es: {
      word: "queue",
      definition:
        "Una estructura de datos o servicio que almacena tareas o mensajes en orden hasta que puedan ser procesados. Las colas desacoplan a los productores de los consumidores y permiten distribuir el trabajo entre workers.",
      example:
        "Send the email via a queue so the API response is not delayed while the email is being sent.",
    },
  },

  // ── infrastructure ───────────────────────────────────────────────────────
  {
    slug: "ci",
    category: "infrastructure",
    related: ["cd", "ci-cd", "pipeline", "deployment", "testing"],
    en: {
      word: "CI",
      definition:
        "Continuous Integration. The practice of automatically building and testing code every time a developer pushes a change. CI catches integration problems early, before they reach production.",
      example: "The CI pipeline runs the test suite on every pull request.",
    },
    es: {
      word: "CI",
      definition:
        "Continuous Integration (Integracion Continua). La practica de construir y probar automaticamente el codigo cada vez que un desarrollador sube un cambio. El CI detecta problemas de integracion temprano, antes de que lleguen a produccion.",
      example: "The CI pipeline runs the test suite on every pull request.",
    },
  },
  {
    slug: "cd",
    category: "infrastructure",
    related: ["ci", "ci-cd", "pipeline", "deployment", "staging"],
    en: {
      word: "CD",
      definition:
        "Continuous Delivery or Continuous Deployment. Continuous Delivery means code is always in a deployable state and can be released with a manual trigger. Continuous Deployment goes further: every passing build is deployed automatically.",
      example: "With CD enabled, every merge to main is deployed to production within minutes.",
    },
    es: {
      word: "CD",
      definition:
        "Continuous Delivery o Continuous Deployment (Entrega Continua o Despliegue Continuo). Continuous Delivery significa que el codigo esta siempre en un estado desplegable y puede lanzarse con un activador manual. Continuous Deployment va mas alla: cada build exitoso se despliega automaticamente.",
      example: "With CD enabled, every merge to main is deployed to production within minutes.",
    },
  },
  {
    slug: "ci-cd",
    category: "infrastructure",
    related: ["ci", "cd", "pipeline", "deployment", "environment"],
    en: {
      word: "CI/CD",
      definition:
        "The combination of Continuous Integration and Continuous Delivery or Deployment. A CI/CD pipeline automates the process of building, testing, and deploying code changes, reducing manual effort and the risk of human error.",
      example: "Set up a CI/CD pipeline so every pull request is tested automatically and merges deploy themselves.",
    },
    es: {
      word: "CI/CD",
      definition:
        "La combinacion de Continuous Integration y Continuous Delivery o Deployment. Un pipeline de CI/CD automatiza el proceso de construir, probar y desplegar cambios de codigo, reduciendo el esfuerzo manual y el riesgo de error humano.",
      example: "Set up a CI/CD pipeline so every pull request is tested automatically and merges deploy themselves.",
    },
  },
  {
    slug: "environment",
    category: "infrastructure",
    related: ["production", "staging", "development", "local", "deployment"],
    en: {
      word: "environment",
      definition:
        "A configured system where an application runs. Common environments are local (your machine), development, staging, and production. Each environment may have different configuration, data, and access controls.",
      example: "Test the change in the staging environment before pushing it to production.",
    },
    es: {
      word: "environment",
      definition:
        "Un sistema configurado donde se ejecuta una aplicacion. Los entornos comunes son local (tu maquina), desarrollo, staging y produccion. Cada entorno puede tener configuracion, datos y controles de acceso diferentes.",
      example: "Test the change in the staging environment before pushing it to production.",
    },
  },
  {
    slug: "production",
    category: "infrastructure",
    related: ["staging", "development", "environment", "deployment", "rollback"],
    en: {
      word: "production",
      definition:
        "The live environment where real users interact with the application. Changes to production have immediate impact, so they must be tested thoroughly before deployment. Abbreviated as 'prod'.",
      example: "Never test untested changes directly in production.",
    },
    es: {
      word: "production",
      definition:
        "El entorno en vivo donde los usuarios reales interactuan con la aplicacion. Los cambios en produccion tienen impacto inmediato, por lo que deben probarse exhaustivamente antes del despliegue. Se abrevia como 'prod'.",
      example: "Never test untested changes directly in production.",
    },
  },
  {
    slug: "staging",
    category: "infrastructure",
    related: ["production", "development", "environment", "deployment", "ci-cd"],
    en: {
      word: "staging",
      definition:
        "An environment that mirrors production as closely as possible, used for final testing before a release. Staging lets you catch issues that only appear with production-like configuration or data volumes.",
      example: "Deploy to staging first and have QA verify the feature before it goes to production.",
    },
    es: {
      word: "staging",
      definition:
        "Un entorno que refleja la produccion lo mas fielmente posible, usado para pruebas finales antes de un lanzamiento. El staging permite detectar problemas que solo aparecen con configuracion o volumenes de datos similares a los de produccion.",
      example: "Deploy to staging first and have QA verify the feature before it goes to production.",
    },
  },
  {
    slug: "development",
    category: "infrastructure",
    related: ["staging", "production", "environment", "local", "ci-cd"],
    en: {
      word: "development",
      definition:
        "The environment where new features are built and tested by developers. In the context of environments, 'development' (or 'dev') is a shared server environment that sits between local machines and staging.",
      example: "The feature is deployed to development so the team can review it before staging.",
    },
    es: {
      word: "development",
      definition:
        "El entorno donde los desarrolladores construyen y prueban nuevas funcionalidades. En el contexto de entornos, 'development' (o 'dev') es un entorno de servidor compartido que se encuentra entre las maquinas locales y el staging.",
      example: "The feature is deployed to development so the team can review it before staging.",
    },
  },
  {
    slug: "local",
    category: "infrastructure",
    related: ["development", "environment", "server", "docker", "container"],
    en: {
      word: "local",
      definition:
        "Running on your own machine rather than on a remote server. Local development lets you make changes quickly without deploying. 'Run it locally' means starting the application on your computer.",
      example: "Run the app locally with docker compose up before pushing your changes.",
    },
    es: {
      word: "local",
      definition:
        "Ejecutandose en tu propia maquina en lugar de en un servidor remoto. El desarrollo local te permite hacer cambios rapidamente sin necesidad de desplegar. 'Ejecutarlo localmente' significa iniciar la aplicacion en tu computadora.",
      example: "Run the app locally with docker compose up before pushing your changes.",
    },
  },
  {
    slug: "pipeline",
    category: "infrastructure",
    related: ["ci-cd", "ci", "cd", "deployment", "environment"],
    en: {
      word: "pipeline",
      definition:
        "An automated sequence of steps that transforms or processes something. In CI/CD, a pipeline runs steps like build, test, and deploy in order when code is pushed. In data engineering, a pipeline moves and transforms data.",
      example: "The pipeline fails at the test step because a unit test is broken.",
    },
    es: {
      word: "pipeline",
      definition:
        "Una secuencia automatizada de pasos que transforma o procesa algo. En CI/CD, un pipeline ejecuta pasos como build, test y deploy en orden cuando se sube codigo. En ingenieria de datos, un pipeline mueve y transforma datos.",
      example: "The pipeline fails at the test step because a unit test is broken.",
    },
  },
  {
    slug: "pod",
    category: "infrastructure",
    related: ["kubernetes", "container", "docker", "deployment", "scaling"],
    en: {
      word: "pod",
      definition:
        "The smallest deployable unit in Kubernetes. A pod contains one or more containers that share the same network and storage. Kubernetes schedules and manages pods across the cluster.",
      example: "Scale the deployment to three pods to handle the increased traffic.",
    },
    es: {
      word: "pod",
      definition:
        "La unidad desplegable mas pequena en Kubernetes. Un pod contiene uno o mas contenedores que comparten la misma red y almacenamiento. Kubernetes programa y gestiona pods en todo el cluster.",
      example: "Scale the deployment to three pods to handle the increased traffic.",
    },
  },
  {
    slug: "image",
    category: "infrastructure",
    related: ["docker", "container", "registry", "deployment", "build"],
    en: {
      word: "image",
      definition:
        "A read-only template that contains everything needed to run a container: the OS, runtime, application code, and dependencies. Images are built from a Dockerfile and stored in a registry.",
      example: "Build the Docker image and push it to the registry before deploying.",
    },
    es: {
      word: "image",
      definition:
        "Una plantilla de solo lectura que contiene todo lo necesario para ejecutar un contenedor: el sistema operativo, el runtime, el codigo de la aplicacion y las dependencias. Las imagenes se construyen desde un Dockerfile y se almacenan en un registry.",
      example: "Build the Docker image and push it to the registry before deploying.",
    },
  },
  {
    slug: "registry",
    category: "infrastructure",
    related: ["image", "docker", "container", "deployment", "ci-cd"],
    en: {
      word: "registry",
      definition:
        "A storage service for container images. Registries let you push, pull, and version images. Common registries include Docker Hub, AWS ECR, and GitHub Container Registry.",
      example: "Push the image to the registry so the deployment pipeline can pull and run it.",
    },
    es: {
      word: "registry",
      definition:
        "Un servicio de almacenamiento para imagenes de contenedores. Los registries permiten subir, descargar y versionar imagenes. Los registries comunes incluyen Docker Hub, AWS ECR y GitHub Container Registry.",
      example: "Push the image to the registry so the deployment pipeline can pull and run it.",
    },
  },
  {
    slug: "load-balancer",
    category: "infrastructure",
    related: ["server", "scaling", "kubernetes", "proxy", "deployment"],
    en: {
      word: "load balancer",
      definition:
        "A component that distributes incoming network traffic across multiple servers or pods. Load balancers improve availability and scalability by ensuring no single server is overwhelmed.",
      example: "The load balancer routes each request to the least busy server.",
    },
    es: {
      word: "load balancer",
      definition:
        "Un componente que distribuye el trafico de red entrante entre multiples servidores o pods. Los balanceadores de carga mejoran la disponibilidad y escalabilidad asegurando que ningun servidor individual quede saturado.",
      example: "The load balancer routes each request to the least busy server.",
    },
  },
  {
    slug: "scaling",
    category: "infrastructure",
    related: ["load-balancer", "kubernetes", "server", "performance", "deployment"],
    en: {
      word: "scaling",
      definition:
        "Adjusting the capacity of a system to handle more (or less) load. Vertical scaling adds resources to a single server. Horizontal scaling adds more servers. Auto-scaling adjusts capacity automatically based on demand.",
      example: "Horizontal scaling by adding more pods is safer than vertical scaling for this service.",
    },
    es: {
      word: "scaling",
      definition:
        "Ajustar la capacidad de un sistema para manejar mas (o menos) carga. El escalado vertical agrega recursos a un solo servidor. El escalado horizontal agrega mas servidores. El auto-scaling ajusta la capacidad automaticamente segun la demanda.",
      example: "Horizontal scaling by adding more pods is safer than vertical scaling for this service.",
    },
  },
  {
    slug: "virtual-machine",
    category: "infrastructure",
    related: ["server", "container", "docker", "cloud", "instance"],
    en: {
      word: "virtual machine",
      definition:
        "A software emulation of a physical computer that runs on top of a host machine. Virtual machines provide full isolation and can run different operating systems. Containers are lighter-weight alternatives to VMs.",
      example: "Spin up a virtual machine in the cloud to test the installation script.",
    },
    es: {
      word: "virtual machine",
      definition:
        "Una emulacion por software de una computadora fisica que se ejecuta sobre una maquina host. Las maquinas virtuales proporcionan aislamiento completo y pueden ejecutar diferentes sistemas operativos. Los contenedores son alternativas mas ligeras a las VMs.",
      example: "Spin up a virtual machine in the cloud to test the installation script.",
    },
  },
  {
    slug: "container",
    category: "infrastructure",
    related: ["docker", "kubernetes", "deployment", "server", "process"],
    en: {
      word: "container",
      definition:
        "A lightweight, isolated environment that packages an application and all its dependencies together. Containers run consistently across different machines because they include everything the app needs.",
      example: "Run the application in a Docker container to make sure it works the same in dev and production.",
    },
    es: {
      word: "container",
      definition:
        "Un entorno ligero y aislado que empaqueta una aplicacion y todas sus dependencias. Los contenedores se ejecutan de forma consistente en diferentes maquinas porque incluyen todo lo que la aplicacion necesita.",
      example:
        "Run the application in a Docker container to make sure it works the same in dev and production.",
    },
  },
  {
    slug: "docker",
    category: "infrastructure",
    related: ["container", "kubernetes", "deployment", "server", "process"],
    en: {
      word: "Docker",
      definition:
        "The most widely used platform for building, shipping, and running containers. Docker packages your application and its environment into an image that runs identically anywhere.",
      example: "Write a Dockerfile to define how the application should be built and run.",
    },
    es: {
      word: "Docker",
      definition:
        "La plataforma mas ampliamente usada para construir, distribuir y ejecutar contenedores. Docker empaqueta tu aplicacion y su entorno en una imagen que se ejecuta de forma identica en cualquier lugar.",
      example: "Write a Dockerfile to define how the application should be built and run.",
    },
  },
  {
    slug: "kubernetes",
    category: "infrastructure",
    related: ["docker", "container", "deployment", "server", "process"],
    en: {
      word: "Kubernetes",
      definition:
        "An open-source system for automating the deployment, scaling, and management of containerized applications. Often abbreviated as K8s.",
      example: "The application runs on Kubernetes with three replicas for high availability.",
    },
    es: {
      word: "Kubernetes",
      definition:
        "Un sistema de codigo abierto para automatizar el despliegue, escalado y gestion de aplicaciones en contenedores. A menudo se abrevia como K8s.",
      example: "The application runs on Kubernetes with three replicas for high availability.",
    },
  },
  {
    slug: "server",
    category: "infrastructure",
    related: ["client", "api", "deployment", "container", "protocol"],
    en: {
      word: "server",
      definition:
        "A computer or program that provides services or resources to other programs (clients) over a network. A web server handles HTTP requests; a database server handles queries.",
      example: "The server returns a 500 error when the database connection times out.",
    },
    es: {
      word: "server",
      definition:
        "Una computadora o programa que proporciona servicios o recursos a otros programas (clientes) a traves de una red. Un servidor web maneja solicitudes HTTP; un servidor de base de datos maneja consultas.",
      example: "The server returns a 500 error when the database connection times out.",
    },
  },
  {
    slug: "client",
    category: "infrastructure",
    related: ["server", "api", "http", "protocol", "rest"],
    en: {
      word: "client",
      definition:
        "A program or device that requests services from a server. In web development, the browser is the client. The term also refers to code that runs on the user's device, as opposed to server-side code.",
      example: "The client sends a POST request to the server to create a new user.",
    },
    es: {
      word: "client",
      definition:
        "Un programa o dispositivo que solicita servicios a un servidor. En desarrollo web, el navegador es el cliente. El termino tambien se refiere al codigo que se ejecuta en el dispositivo del usuario, a diferencia del codigo del lado del servidor.",
      example: "The client sends a POST request to the server to create a new user.",
    },
  },
  {
    slug: "process",
    category: "infrastructure",
    related: ["thread", "runtime", "server", "container", "queue"],
    en: {
      word: "process",
      definition:
        "An instance of a program in execution. Each process has its own memory space. Multiple processes can run on the same machine at the same time.",
      example: "The background process handles email sending without blocking the API.",
    },
    es: {
      word: "process",
      definition:
        "Una instancia de un programa en ejecucion. Cada proceso tiene su propio espacio de memoria. Multiples procesos pueden ejecutarse en la misma maquina al mismo tiempo.",
      example: "The background process handles email sending without blocking the API.",
    },
  },
  {
    slug: "thread",
    category: "infrastructure",
    related: ["process", "runtime", "async", "queue", "server"],
    en: {
      word: "thread",
      definition:
        "The smallest unit of execution within a process. Threads within the same process share memory. Multi-threaded programs can run tasks concurrently.",
      example: "The server handles each incoming request on a separate thread.",
    },
    es: {
      word: "thread",
      definition:
        "La unidad mas pequena de ejecucion dentro de un proceso. Los threads dentro del mismo proceso comparten memoria. Los programas multi-thread pueden ejecutar tareas de forma concurrente.",
      example: "The server handles each incoming request on a separate thread.",
    },
  },

  // ── networking ───────────────────────────────────────────────────────────
  {
    slug: "dns",
    category: "networking",
    related: ["ip-address", "http", "https", "server", "protocol"],
    en: {
      word: "DNS",
      definition:
        "Domain Name System. The internet's address book: it translates human-readable domain names (like lingua-e.com) into IP addresses that computers use to communicate. Without DNS, you would need to memorize IP addresses.",
      example: "DNS propagation can take up to 48 hours after you update your domain records.",
    },
    es: {
      word: "DNS",
      definition:
        "Domain Name System (Sistema de Nombres de Dominio). La agenda de direcciones de internet: traduce nombres de dominio legibles por humanos (como lingua-e.com) en direcciones IP que las computadoras usan para comunicarse. Sin DNS, tendrias que memorizar direcciones IP.",
      example: "DNS propagation can take up to 48 hours after you update your domain records.",
    },
  },
  {
    slug: "ip-address",
    category: "networking",
    related: ["dns", "protocol", "server", "http", "socket"],
    en: {
      word: "IP address",
      definition:
        "A numerical label assigned to each device on a network. IPv4 addresses look like 192.168.1.1; IPv6 addresses are longer. IP addresses identify where to send data on a network.",
      example: "Whitelist the server's IP address in the firewall rules.",
    },
    es: {
      word: "IP address",
      definition:
        "Una etiqueta numerica asignada a cada dispositivo en una red. Las direcciones IPv4 tienen la forma 192.168.1.1; las direcciones IPv6 son mas largas. Las direcciones IP identifican a donde enviar datos en una red.",
      example: "Whitelist the server's IP address in the firewall rules.",
    },
  },
  {
    slug: "latency",
    category: "networking",
    related: ["bandwidth", "timeout", "performance", "protocol", "server"],
    en: {
      word: "latency",
      definition:
        "The time it takes for data to travel from source to destination. High latency means slow responses. Network latency is measured in milliseconds and is affected by physical distance, routing, and congestion.",
      example: "Users in South America experience higher latency because the servers are in the US.",
    },
    es: {
      word: "latency",
      definition:
        "El tiempo que tarda en viajar un dato desde el origen hasta el destino. Una latencia alta significa respuestas lentas. La latencia de red se mide en milisegundos y se ve afectada por la distancia fisica, el enrutamiento y la congestion.",
      example: "Users in South America experience higher latency because the servers are in the US.",
    },
  },
  {
    slug: "request",
    category: "networking",
    related: ["response", "http", "api", "rest", "cors"],
    en: {
      word: "request",
      definition:
        "A message sent by a client to a server asking for data or an action. An HTTP request includes a method (GET, POST, etc.), a URL, headers, and optionally a body.",
      example: "The request timed out because the server took more than 30 seconds to respond.",
    },
    es: {
      word: "request",
      definition:
        "Un mensaje enviado por un cliente a un servidor pidiendo datos o una accion. Una solicitud HTTP incluye un metodo (GET, POST, etc.), una URL, encabezados y opcionalmente un cuerpo.",
      example: "The request timed out because the server took more than 30 seconds to respond.",
    },
  },
  {
    slug: "response",
    category: "networking",
    related: ["request", "http", "api", "rest", "json"],
    en: {
      word: "response",
      definition:
        "The message a server sends back after receiving a request. An HTTP response includes a status code (200, 404, 500, etc.), headers, and optionally a body containing data.",
      example: "Check the response status code to know if the API call succeeded.",
    },
    es: {
      word: "response",
      definition:
        "El mensaje que un servidor envia de vuelta despues de recibir una solicitud. Una respuesta HTTP incluye un codigo de estado (200, 404, 500, etc.), encabezados y opcionalmente un cuerpo con datos.",
      example: "Check the response status code to know if the API call succeeded.",
    },
  },
  {
    slug: "route",
    category: "networking",
    related: ["api", "rest", "http", "endpoint", "middleware"],
    en: {
      word: "route",
      definition:
        "A URL path mapped to a handler function in a web application. Routes define what code runs when a specific URL is requested. For example, GET /users might be a route that returns a list of users.",
      example: "Add a new route for the /reset-password endpoint.",
    },
    es: {
      word: "route",
      definition:
        "Una ruta de URL mapeada a una funcion de manejo en una aplicacion web. Las rutas definen que codigo se ejecuta cuando se solicita una URL especifica. Por ejemplo, GET /users podria ser una ruta que devuelve una lista de usuarios.",
      example: "Add a new route for the /reset-password endpoint.",
    },
  },
  {
    slug: "socket",
    category: "networking",
    related: ["websocket", "protocol", "server", "client", "ip-address"],
    en: {
      word: "socket",
      definition:
        "An endpoint for communication between two machines over a network. A socket is identified by an IP address and a port number. Web Sockets (WebSocket) are a higher-level protocol built on top of TCP sockets.",
      example: "The server listens on port 8080 and accepts socket connections from clients.",
    },
    es: {
      word: "socket",
      definition:
        "Un punto final para la comunicacion entre dos maquinas en una red. Un socket se identifica por una direccion IP y un numero de puerto. Los Web Sockets (WebSocket) son un protocolo de nivel superior construido sobre sockets TCP.",
      example: "The server listens on port 8080 and accepts socket connections from clients.",
    },
  },
  {
    slug: "timeout",
    category: "networking",
    related: ["request", "latency", "server", "api", "error"],
    en: {
      word: "timeout",
      definition:
        "The maximum time allowed for an operation to complete before it is cancelled. If a server does not respond within the timeout period, the client gives up and returns an error. Timeouts prevent requests from waiting forever.",
      example: "Set a reasonable timeout on API calls so the UI does not hang indefinitely.",
    },
    es: {
      word: "timeout",
      definition:
        "El tiempo maximo permitido para que una operacion se complete antes de cancelarse. Si un servidor no responde dentro del periodo de timeout, el cliente abandona y devuelve un error. Los timeouts impiden que las solicitudes esperen para siempre.",
      example: "Set a reasonable timeout on API calls so the UI does not hang indefinitely.",
    },
  },
  {
    slug: "bandwidth",
    category: "networking",
    related: ["latency", "protocol", "server", "performance", "throughput"],
    en: {
      word: "bandwidth",
      definition:
        "The maximum amount of data that can be transmitted over a network connection per unit of time, measured in bits per second (bps). High bandwidth allows more data to flow simultaneously.",
      example: "Video streaming requires much more bandwidth than serving API responses.",
    },
    es: {
      word: "bandwidth",
      definition:
        "La cantidad maxima de datos que puede transmitirse a traves de una conexion de red por unidad de tiempo, medida en bits por segundo (bps). Un ancho de banda alto permite que fluyan mas datos simultaneamente.",
      example: "Video streaming requires much more bandwidth than serving API responses.",
    },
  },
  {
    slug: "proxy",
    category: "networking",
    related: ["server", "load-balancer", "cors", "https", "middleware"],
    en: {
      word: "proxy",
      definition:
        "A server that acts as an intermediary between a client and another server. Proxies can cache responses, add security headers, route traffic, or hide the identity of the client or server.",
      example: "Route API requests through a proxy to avoid CORS issues in the browser.",
    },
    es: {
      word: "proxy",
      definition:
        "Un servidor que actua como intermediario entre un cliente y otro servidor. Los proxies pueden cachear respuestas, agregar encabezados de seguridad, enrutar trafico u ocultar la identidad del cliente o del servidor.",
      example: "Route API requests through a proxy to avoid CORS issues in the browser.",
    },
  },
  {
    slug: "protocol",
    category: "networking",
    related: ["http", "https", "websocket", "rest", "graphql"],
    en: {
      word: "protocol",
      definition:
        "A set of rules that define how data is transmitted and received between systems over a network. Common protocols include HTTP, HTTPS, WebSocket, and TCP/IP.",
      example: "The API uses the HTTPS protocol to encrypt data in transit.",
    },
    es: {
      word: "protocol",
      definition:
        "Un conjunto de reglas que definen como se transmiten y reciben datos entre sistemas a traves de una red. Los protocolos comunes incluyen HTTP, HTTPS, WebSocket y TCP/IP.",
      example: "The API uses the HTTPS protocol to encrypt data in transit.",
    },
  },
  {
    slug: "http",
    category: "networking",
    related: ["https", "rest", "api", "protocol", "cors"],
    en: {
      word: "HTTP",
      definition:
        "HyperText Transfer Protocol. The foundation of data communication on the web. HTTP defines how clients request resources and how servers respond. Each HTTP message has a method (GET, POST, etc.), a URL, headers, and optionally a body.",
      example: "The API returns an HTTP 404 status code when the resource is not found.",
    },
    es: {
      word: "HTTP",
      definition:
        "HyperText Transfer Protocol (Protocolo de Transferencia de Hipertexto). La base de la comunicacion de datos en la web. HTTP define como los clientes solicitan recursos y como responden los servidores. Cada mensaje HTTP tiene un metodo (GET, POST, etc.), una URL, encabezados y opcionalmente un cuerpo.",
      example: "The API returns an HTTP 404 status code when the resource is not found.",
    },
  },
  {
    slug: "https",
    category: "networking",
    related: ["http", "encryption", "ssl", "protocol", "cors"],
    en: {
      word: "HTTPS",
      definition:
        "HyperText Transfer Protocol Secure. The encrypted version of HTTP. HTTPS uses TLS to encrypt the data sent between client and server so it cannot be intercepted.",
      example: "Always use HTTPS in production to protect user data in transit.",
    },
    es: {
      word: "HTTPS",
      definition:
        "HyperText Transfer Protocol Secure (Protocolo de Transferencia de Hipertexto Seguro). La version cifrada de HTTP. HTTPS usa TLS para cifrar los datos enviados entre cliente y servidor para que no puedan ser interceptados.",
      example: "Always use HTTPS in production to protect user data in transit.",
    },
  },
  {
    slug: "websocket",
    category: "networking",
    related: ["http", "protocol", "rest", "graphql", "server"],
    en: {
      word: "WebSocket",
      definition:
        "A communication protocol that provides a persistent, full-duplex connection between a client and server over a single TCP connection. WebSockets allow real-time data exchange without the overhead of polling.",
      example: "Use WebSockets to push live updates to the user's browser without polling.",
    },
    es: {
      word: "WebSocket",
      definition:
        "Un protocolo de comunicacion que proporciona una conexion persistente y bidireccional entre un cliente y un servidor sobre una sola conexion TCP. Los WebSockets permiten el intercambio de datos en tiempo real sin la sobrecarga del polling.",
      example: "Use WebSockets to push live updates to the user's browser without polling.",
    },
  },
  {
    slug: "graphql",
    category: "networking",
    related: ["rest", "api", "json", "sdk", "websocket"],
    en: {
      word: "GraphQL",
      definition:
        "A query language for APIs that lets clients request exactly the data they need. Unlike REST, a GraphQL API typically has a single endpoint and clients describe the shape of the response.",
      example: "With GraphQL, the client asks for only the user's name and email, not the whole user object.",
    },
    es: {
      word: "GraphQL",
      definition:
        "Un lenguaje de consulta para APIs que permite a los clientes solicitar exactamente los datos que necesitan. A diferencia de REST, una API de GraphQL tipicamente tiene un solo endpoint y los clientes describen la forma de la respuesta.",
      example:
        "With GraphQL, the client asks for only the user's name and email, not the whole user object.",
    },
  },
  {
    slug: "rest",
    category: "networking",
    related: ["api", "http", "json", "graphql", "authentication"],
    en: {
      word: "REST",
      definition:
        "Representational State Transfer. An architectural style for designing APIs that uses standard HTTP methods (GET, POST, PUT, DELETE) and treats server-side data as resources identified by URLs.",
      example: "The backend exposes a REST API with endpoints for users, orders, and products.",
    },
    es: {
      word: "REST",
      definition:
        "Representational State Transfer (Transferencia de Estado Representacional). Un estilo arquitectonico para disenar APIs que usa metodos HTTP estandar (GET, POST, PUT, DELETE) y trata los datos del servidor como recursos identificados por URLs.",
      example: "The backend exposes a REST API with endpoints for users, orders, and products.",
    },
  },
  {
    slug: "json",
    category: "networking",
    related: ["api", "rest", "xml", "yaml", "schema"],
    en: {
      word: "JSON",
      definition:
        "JavaScript Object Notation. A lightweight, text-based data format that is easy for humans to read and for machines to parse. JSON is the most common format for REST API responses.",
      example: "The API returns the user data as a JSON object with name, email, and id fields.",
    },
    es: {
      word: "JSON",
      definition:
        "JavaScript Object Notation. Un formato de datos ligero basado en texto que es facil de leer para los humanos y de analizar para las maquinas. JSON es el formato mas comun para las respuestas de las APIs REST.",
      example: "The API returns the user data as a JSON object with name, email, and id fields.",
    },
  },
  {
    slug: "xml",
    category: "networking",
    related: ["json", "yaml", "api", "schema", "rest"],
    en: {
      word: "XML",
      definition:
        "eXtensible Markup Language. A text-based format for storing and transporting data using tags. XML is more verbose than JSON and is common in older enterprise systems and protocols like SOAP.",
      example: "The legacy payment API returns responses in XML format.",
    },
    es: {
      word: "XML",
      definition:
        "eXtensible Markup Language (Lenguaje de Marcado Extensible). Un formato basado en texto para almacenar y transportar datos usando etiquetas. XML es mas verbose que JSON y es comun en sistemas empresariales mas antiguos y protocolos como SOAP.",
      example: "The legacy payment API returns responses in XML format.",
    },
  },
  {
    slug: "yaml",
    category: "networking",
    related: ["json", "xml", "schema", "docker", "kubernetes"],
    en: {
      word: "YAML",
      definition:
        'YAML Ain\'t Markup Language. A human-readable data serialization format that uses indentation instead of brackets. YAML is commonly used for configuration files (Docker Compose, Kubernetes, CI/CD pipelines).',
      example: "The Docker Compose configuration is defined in a docker-compose.yaml file.",
    },
    es: {
      word: "YAML",
      definition:
        "YAML Ain't Markup Language. Un formato de serializacion de datos legible por humanos que usa indentacion en lugar de corchetes. YAML se usa comunmente para archivos de configuracion (Docker Compose, Kubernetes, pipelines de CI/CD).",
      example: "The Docker Compose configuration is defined in a docker-compose.yaml file.",
    },
  },
  {
    slug: "cors",
    category: "networking",
    related: ["http", "https", "api", "rest", "authentication"],
    en: {
      word: "CORS",
      definition:
        "Cross-Origin Resource Sharing. A browser security mechanism that controls which domains can make HTTP requests to an API hosted on a different domain. Servers configure CORS headers to allow or block cross-origin requests.",
      example: "Add CORS headers to the API response to allow the frontend to call it from a different domain.",
    },
    es: {
      word: "CORS",
      definition:
        "Cross-Origin Resource Sharing (Intercambio de Recursos de Origen Cruzado). Un mecanismo de seguridad del navegador que controla que dominios pueden hacer solicitudes HTTP a una API alojada en un dominio diferente. Los servidores configuran los encabezados CORS para permitir o bloquear solicitudes de origen cruzado.",
      example:
        "Add CORS headers to the API response to allow the frontend to call it from a different domain.",
    },
  },

  // ── security ─────────────────────────────────────────────────────────────
  {
    slug: "access-control",
    category: "security",
    related: ["authorization", "permission", "authentication", "token", "firewall"],
    en: {
      word: "access control",
      definition:
        "The practice of restricting who can view or use resources in a system. Access control systems check identity (authentication) and permission (authorization) before allowing any action.",
      example: "The access control list defines which roles can read or write each API endpoint.",
    },
    es: {
      word: "access control",
      definition:
        "La practica de restringir quien puede ver o usar recursos en un sistema. Los sistemas de control de acceso verifican la identidad (autenticacion) y el permiso (autorizacion) antes de permitir cualquier accion.",
      example: "The access control list defines which roles can read or write each API endpoint.",
    },
  },
  {
    slug: "credential",
    category: "security",
    related: ["authentication", "secret", "token", "password", "encryption"],
    en: {
      word: "credential",
      definition:
        "A piece of information used to prove identity, such as a username and password, an API key, or a certificate. Credentials must be stored securely and never exposed in logs or client-side code.",
      example: "Never hardcode credentials in source code; use environment variables instead.",
    },
    es: {
      word: "credential",
      definition:
        "Un dato utilizado para probar la identidad, como un nombre de usuario y contrasena, una clave de API o un certificado. Las credenciales deben almacenarse de forma segura y nunca exponerse en logs o codigo del lado del cliente.",
      example: "Never hardcode credentials in source code; use environment variables instead.",
    },
  },
  {
    slug: "firewall",
    category: "security",
    related: ["access-control", "ip-address", "permission", "server", "https"],
    en: {
      word: "firewall",
      definition:
        "A network security system that monitors and controls incoming and outgoing traffic based on predefined rules. Firewalls block unauthorized access while allowing legitimate traffic through.",
      example: "Configure the firewall to allow traffic only on ports 80 and 443.",
    },
    es: {
      word: "firewall",
      definition:
        "Un sistema de seguridad de red que monitorea y controla el trafico entrante y saliente basandose en reglas predefinidas. Los firewalls bloquean el acceso no autorizado mientras permiten el trafico legitimo.",
      example: "Configure the firewall to allow traffic only on ports 80 and 443.",
    },
  },
  {
    slug: "permission",
    category: "security",
    related: ["authorization", "access-control", "role", "authentication", "token"],
    en: {
      word: "permission",
      definition:
        "An authorization that allows a user or system to perform a specific action or access a specific resource. Permissions are typically assigned to roles, and users inherit permissions through their role.",
      example: "Only users with the admin permission can delete other accounts.",
    },
    es: {
      word: "permission",
      definition:
        "Una autorizacion que permite a un usuario o sistema realizar una accion especifica o acceder a un recurso especifico. Los permisos tipicamente se asignan a roles, y los usuarios heredan los permisos a traves de su rol.",
      example: "Only users with the admin permission can delete other accounts.",
    },
  },
  {
    slug: "secret",
    category: "security",
    related: ["credential", "encryption", "token", "environment", "access-control"],
    en: {
      word: "secret",
      definition:
        "Sensitive configuration values such as API keys, database passwords, and private keys that must be kept out of source code. Secrets are stored in environment variables, secret managers, or vaults.",
      example: "Rotate the secret immediately if it is accidentally committed to the repository.",
    },
    es: {
      word: "secret",
      definition:
        "Valores de configuracion sensibles como claves de API, contrasenas de bases de datos y claves privadas que deben mantenerse fuera del codigo fuente. Los secrets se almacenan en variables de entorno, gestores de secrets o vaults.",
      example: "Rotate the secret immediately if it is accidentally committed to the repository.",
    },
  },
  {
    slug: "vulnerability",
    category: "security",
    related: ["exploit", "xss", "csrf", "sql-injection", "encryption"],
    en: {
      word: "vulnerability",
      definition:
        "A weakness in a system that can be exploited by an attacker to gain unauthorized access, steal data, or disrupt service. Vulnerabilities can exist in code, configuration, or third-party dependencies.",
      example: "The security scan found a known vulnerability in one of our npm dependencies.",
    },
    es: {
      word: "vulnerability",
      definition:
        "Una debilidad en un sistema que puede ser explotada por un atacante para obtener acceso no autorizado, robar datos o interrumpir el servicio. Las vulnerabilidades pueden existir en el codigo, la configuracion o las dependencias de terceros.",
      example: "The security scan found a known vulnerability in one of our npm dependencies.",
    },
  },
  {
    slug: "exploit",
    category: "security",
    related: ["vulnerability", "xss", "csrf", "sql-injection", "access-control"],
    en: {
      word: "exploit",
      definition:
        "A piece of code or a technique that takes advantage of a vulnerability to attack a system. Exploits can allow attackers to run arbitrary code, escalate privileges, or steal data.",
      example: "The patch closes the exploit that allowed unauthenticated users to access admin routes.",
    },
    es: {
      word: "exploit",
      definition:
        "Un fragmento de codigo o una tecnica que aprovecha una vulnerabilidad para atacar un sistema. Los exploits pueden permitir a los atacantes ejecutar codigo arbitrario, escalar privilegios o robar datos.",
      example: "The patch closes the exploit that allowed unauthenticated users to access admin routes.",
    },
  },
  {
    slug: "csrf",
    category: "security",
    related: ["xss", "cookie", "authentication", "token", "vulnerability"],
    en: {
      word: "CSRF",
      definition:
        "Cross-Site Request Forgery. An attack where a malicious website tricks a user's browser into making an unwanted request to another site where the user is authenticated. Prevented by including an unpredictable token with each state-changing request.",
      example: "Include a CSRF token in all forms to prevent cross-site request forgery attacks.",
    },
    es: {
      word: "CSRF",
      definition:
        "Cross-Site Request Forgery (Falsificacion de Solicitudes entre Sitios). Un ataque donde un sitio web malicioso engana al navegador del usuario para que haga una solicitud no deseada a otro sitio donde el usuario esta autenticado. Se previene incluyendo un token impredecible en cada solicitud que cambia el estado.",
      example: "Include a CSRF token in all forms to prevent cross-site request forgery attacks.",
    },
  },
  {
    slug: "xss",
    category: "security",
    related: ["csrf", "vulnerability", "cookie", "html", "exploit"],
    en: {
      word: "XSS",
      definition:
        "Cross-Site Scripting. An attack where an attacker injects malicious JavaScript into a web page viewed by other users. XSS can steal cookies, capture keystrokes, or redirect users. Prevented by escaping all user-supplied output.",
      example: "Sanitize user input to prevent XSS attacks from injecting scripts into the page.",
    },
    es: {
      word: "XSS",
      definition:
        "Cross-Site Scripting (Scripting entre Sitios). Un ataque donde un atacante inyecta JavaScript malicioso en una pagina web vista por otros usuarios. XSS puede robar cookies, capturar teclas presionadas o redirigir usuarios. Se previene escapando toda la salida proporcionada por el usuario.",
      example: "Sanitize user input to prevent XSS attacks from injecting scripts into the page.",
    },
  },
  {
    slug: "sql-injection",
    category: "security",
    related: ["vulnerability", "exploit", "database", "sql", "access-control"],
    en: {
      word: "SQL injection",
      definition:
        "An attack where an attacker inserts malicious SQL code into an input field, causing the database to execute unintended commands. Prevented by using parameterized queries or prepared statements instead of string concatenation.",
      example: "Use parameterized queries to prevent SQL injection when building database queries from user input.",
    },
    es: {
      word: "SQL injection",
      definition:
        "Un ataque donde un atacante inserta codigo SQL malicioso en un campo de entrada, causando que la base de datos ejecute comandos no deseados. Se previene usando consultas parametrizadas o sentencias preparadas en lugar de concatenacion de cadenas.",
      example: "Use parameterized queries to prevent SQL injection when building database queries from user input.",
    },
  },
  {
    slug: "authentication",
    category: "security",
    related: ["authorization", "token", "session", "encryption", "api"],
    wordForms: [
      {
        form: "authenticate",
        partOfSpeech: "verb (infinitive)",
        en: "To verify the identity of a user or system",
        es: "Verificar la identidad de un usuario o sistema",
        example: "The user must authenticate before accessing the dashboard.",
      },
      {
        form: "authenticated",
        partOfSpeech: "past tense / adjective",
        en: "Having successfully verified identity",
        es: "Habiendo verificado la identidad con exito",
        example: "Only authenticated users can access this endpoint.",
      },
      {
        form: "authenticating",
        partOfSpeech: "gerund",
        en: "In the process of verifying identity",
        es: "En proceso de verificar la identidad",
        example: "The middleware is authenticating the request.",
      },
    ],
    en: {
      word: "authentication",
      definition:
        "The process of verifying the identity of a user or system. Authentication answers the question 'Who are you?' Common methods include passwords, OAuth, and biometrics.",
      example: "The app uses Google OAuth for authentication so users do not need a separate password.",
    },
    es: {
      word: "authentication",
      definition:
        "El proceso de verificar la identidad de un usuario o sistema. La autenticacion responde a la pregunta '¿Quien eres?'. Los metodos comunes incluyen contrasenas, OAuth y biometria.",
      example:
        "The app uses Google OAuth for authentication so users do not need a separate password.",
    },
  },
  {
    slug: "authorization",
    category: "security",
    related: ["authentication", "token", "session", "middleware", "api"],
    wordForms: [
      {
        form: "authorize",
        partOfSpeech: "verb (infinitive)",
        en: "To grant or verify permission for a specific action",
        es: "Otorgar o verificar permiso para una accion especifica",
        example: "The middleware will authorize the request based on the user's role.",
      },
      {
        form: "authorized",
        partOfSpeech: "past tense / adjective",
        en: "Having permission to perform an action",
        es: "Teniendo permiso para realizar una accion",
        example: "Only admin users are authorized to delete accounts.",
      },
    ],
    en: {
      word: "authorization",
      definition:
        "The process of determining whether an authenticated user has permission to perform a specific action. Authorization answers 'What are you allowed to do?' and comes after authentication.",
      example: "The authorization check prevents regular users from accessing the admin panel.",
    },
    es: {
      word: "authorization",
      definition:
        "El proceso de determinar si un usuario autenticado tiene permiso para realizar una accion especifica. La autorizacion responde '¿Que tienes permitido hacer?' y viene despues de la autenticacion.",
      example: "The authorization check prevents regular users from accessing the admin panel.",
    },
  },
  {
    slug: "encryption",
    category: "security",
    related: ["https", "token", "authentication", "hash", "session"],
    wordForms: [
      {
        form: "encrypt",
        partOfSpeech: "verb (infinitive)",
        en: "To convert data into a coded format that can only be read with a key",
        es: "Convertir datos a un formato cifrado que solo puede leerse con una clave",
        example: "Encrypt the user's credit card number before storing it.",
      },
      {
        form: "encrypted",
        partOfSpeech: "past tense / adjective",
        en: "Already converted to an unreadable format",
        es: "Ya convertido a un formato ilegible",
        example: "All passwords are stored encrypted in the database.",
      },
      {
        form: "encrypting",
        partOfSpeech: "gerund",
        en: "In the process of converting data to a coded format",
        es: "En proceso de convertir datos a un formato cifrado",
        example: "Encrypting data at rest protects it if the database is compromised.",
      },
    ],
    en: {
      word: "encryption",
      definition:
        "The process of converting readable data into an encoded format that can only be read by someone who has the decryption key. Encryption protects data in transit (HTTPS) and at rest (encrypted databases).",
      example: "Enable database encryption to protect sensitive data if the server is compromised.",
    },
    es: {
      word: "encryption",
      definition:
        "El proceso de convertir datos legibles a un formato codificado que solo puede ser leido por alguien que tenga la clave de descifrado. El cifrado protege los datos en transito (HTTPS) y en reposo (bases de datos cifradas).",
      example:
        "Enable database encryption to protect sensitive data if the server is compromised.",
    },
  },
  {
    slug: "token",
    category: "security",
    related: ["authentication", "authorization", "session", "encryption", "api"],
    en: {
      word: "token",
      definition:
        "A piece of data used to authenticate requests. JSON Web Tokens (JWTs) are the most common type in web APIs. A token is sent in the Authorization header and the server validates it on every request.",
      example: "Store the JWT token securely and send it in the Authorization header with each API request.",
    },
    es: {
      word: "token",
      definition:
        "Un dato utilizado para autenticar solicitudes. Los JSON Web Tokens (JWTs) son el tipo mas comun en las APIs web. Un token se envia en el encabezado Authorization y el servidor lo valida en cada solicitud.",
      example:
        "Store the JWT token securely and send it in the Authorization header with each API request.",
    },
  },
  {
    slug: "session",
    category: "security",
    related: ["authentication", "cookie", "token", "authorization", "server"],
    en: {
      word: "session",
      definition:
        "A server-side record of a user's interaction with an application over a period of time. Sessions store state between requests and are typically identified by a session ID stored in a cookie.",
      example: "The session expires after 30 minutes of inactivity and the user must log in again.",
    },
    es: {
      word: "session",
      definition:
        "Un registro del lado del servidor de la interaccion de un usuario con una aplicacion durante un periodo de tiempo. Las sesiones almacenan estado entre solicitudes y tipicamente se identifican con un ID de sesion guardado en una cookie.",
      example: "The session expires after 30 minutes of inactivity and the user must log in again.",
    },
  },
  {
    slug: "cookie",
    category: "security",
    related: ["session", "authentication", "token", "https", "cors"],
    en: {
      word: "cookie",
      definition:
        "A small piece of data that a server sends to the browser, which the browser stores and sends back with every subsequent request to the same domain. Cookies are used for sessions, authentication, and tracking.",
      example: "Set the cookie with the HttpOnly and Secure flags to prevent XSS attacks.",
    },
    es: {
      word: "cookie",
      definition:
        "Un pequeno dato que un servidor envia al navegador, que el navegador almacena y reenvía con cada solicitud posterior al mismo dominio. Las cookies se usan para sesiones, autenticacion y seguimiento.",
      example: "Set the cookie with the HttpOnly and Secure flags to prevent XSS attacks.",
    },
  },

  // ── programming ──────────────────────────────────────────────────────────
  {
    slug: "argument",
    category: "programming",
    related: ["parameter", "function", "method", "return-value", "variable"],
    en: {
      word: "argument",
      definition:
        "The actual value passed to a function when it is called. Arguments fill in the parameters defined in the function signature. For example, in print('hello'), 'hello' is the argument.",
      example: "Pass the user ID as an argument to the getUser function.",
    },
    es: {
      word: "argument",
      definition:
        "El valor real pasado a una funcion cuando se llama. Los argumentos llenan los parametros definidos en la firma de la funcion. Por ejemplo, en print('hello'), 'hello' es el argumento.",
      example: "Pass the user ID as an argument to the getUser function.",
    },
  },
  {
    slug: "parameter",
    category: "programming",
    related: ["argument", "function", "method", "return-value", "variable"],
    en: {
      word: "parameter",
      definition:
        "A named variable in a function's definition that receives a value when the function is called. Parameters are placeholders; arguments are the actual values. For example, in function greet(name), name is the parameter.",
      example: "The function has two parameters: userId and includeDeleted.",
    },
    es: {
      word: "parameter",
      definition:
        "Una variable con nombre en la definicion de una funcion que recibe un valor cuando se llama a la funcion. Los parametros son marcadores de posicion; los argumentos son los valores reales. Por ejemplo, en function greet(name), name es el parametro.",
      example: "The function has two parameters: userId and includeDeleted.",
    },
  },
  {
    slug: "callback",
    category: "programming",
    related: ["function", "closure", "async", "promise", "iteration"],
    en: {
      word: "callback",
      definition:
        "A function passed as an argument to another function, to be called when an operation completes. Callbacks are common in asynchronous code and event handling.",
      example: "Pass a callback that runs after the file has finished loading.",
    },
    es: {
      word: "callback",
      definition:
        "Una funcion pasada como argumento a otra funcion, para ser llamada cuando una operacion se completa. Los callbacks son comunes en el codigo asincrono y en el manejo de eventos.",
      example: "Pass a callback that runs after the file has finished loading.",
    },
  },
  {
    slug: "closure",
    category: "programming",
    related: ["function", "scope", "callback", "variable", "module"],
    en: {
      word: "closure",
      definition:
        "A function that remembers the variables from its surrounding scope even after that scope has finished executing. Closures are used to create private state and factory functions.",
      example: "The counter function returns a closure that increments its private count variable.",
    },
    es: {
      word: "closure",
      definition:
        "Una funcion que recuerda las variables de su ambito circundante incluso despues de que ese ambito haya terminado de ejecutarse. Los closures se usan para crear estado privado y funciones de fabrica.",
      example: "The counter function returns a closure that increments its private count variable.",
    },
  },
  {
    slug: "expression",
    category: "programming",
    related: ["statement", "variable", "function", "type", "constant"],
    en: {
      word: "expression",
      definition:
        "A piece of code that evaluates to a value. Examples: 2 + 2, user.name, and getUser(id) are all expressions. An expression produces a result that can be assigned to a variable or passed as an argument.",
      example: "Use a ternary expression to assign the label in a single line.",
    },
    es: {
      word: "expression",
      definition:
        "Un fragmento de codigo que se evalua como un valor. Ejemplos: 2 + 2, user.name y getUser(id) son todos expresiones. Una expresion produce un resultado que puede asignarse a una variable o pasarse como argumento.",
      example: "Use a ternary expression to assign the label in a single line.",
    },
  },
  {
    slug: "loop",
    category: "programming",
    related: ["iteration", "array", "function", "recursion", "statement"],
    en: {
      word: "loop",
      definition:
        "A programming construct that repeats a block of code while a condition is true or for each item in a collection. Common loop types are for, while, and for...of.",
      example: "Use a for loop to process each item in the list.",
    },
    es: {
      word: "loop",
      definition:
        "Una construccion de programacion que repite un bloque de codigo mientras una condicion sea verdadera o para cada elemento de una coleccion. Los tipos de bucle comunes son for, while y for...of.",
      example: "Use a for loop to process each item in the list.",
    },
  },
  {
    slug: "namespace",
    category: "programming",
    related: ["module", "scope", "class", "package", "variable"],
    en: {
      word: "namespace",
      definition:
        "A container that groups identifiers (names of variables, functions, classes) to avoid naming conflicts. Namespaces let different parts of a codebase use the same names without colliding.",
      example: "Use a namespace to organize utility functions and avoid polluting the global scope.",
    },
    es: {
      word: "namespace",
      definition:
        "Un contenedor que agrupa identificadores (nombres de variables, funciones, clases) para evitar conflictos de nombres. Los namespaces permiten que diferentes partes de un codigo usen los mismos nombres sin colisionar.",
      example: "Use a namespace to organize utility functions and avoid polluting the global scope.",
    },
  },
  {
    slug: "return-value",
    category: "programming",
    related: ["function", "method", "argument", "parameter", "expression"],
    en: {
      word: "return value",
      definition:
        "The value a function sends back to the code that called it. Functions can return a value using a return statement. If a function has no return statement, it returns undefined or null depending on the language.",
      example: "Check the return value of the function to know if the operation succeeded.",
    },
    es: {
      word: "return value",
      definition:
        "El valor que una funcion devuelve al codigo que la llamo. Las funciones pueden devolver un valor usando una sentencia return. Si una funcion no tiene sentencia return, devuelve undefined o null segun el lenguaje.",
      example: "Check the return value of the function to know if the operation succeeded.",
    },
  },
  {
    slug: "scope",
    category: "programming",
    related: ["variable", "closure", "namespace", "function", "module"],
    en: {
      word: "scope",
      definition:
        "The region of code where a variable or function is accessible. Variables declared inside a function are local to that function's scope. Variables declared at the top level have global scope.",
      example: "The variable is out of scope outside the function where it was declared.",
    },
    es: {
      word: "scope",
      definition:
        "La region del codigo donde una variable o funcion es accesible. Las variables declaradas dentro de una funcion son locales al ambito de esa funcion. Las variables declaradas en el nivel superior tienen ambito global.",
      example: "The variable is out of scope outside the function where it was declared.",
    },
  },
  {
    slug: "statement",
    category: "programming",
    related: ["expression", "loop", "function", "variable", "return-value"],
    en: {
      word: "statement",
      definition:
        "A complete instruction that performs an action. Statements do not produce values by themselves. Examples include variable declarations, if/else blocks, and return statements.",
      example: "Each statement in the function should do one clear thing.",
    },
    es: {
      word: "statement",
      definition:
        "Una instruccion completa que realiza una accion. Las sentencias no producen valores por si mismas. Los ejemplos incluyen declaraciones de variables, bloques if/else y sentencias return.",
      example: "Each statement in the function should do one clear thing.",
    },
  },
  {
    slug: "type",
    category: "programming",
    related: ["variable", "interface", "class", "function", "constant"],
    en: {
      word: "type",
      definition:
        "A classification that defines what kind of value a variable can hold and what operations can be performed on it. Common types include string, number, boolean, array, and object. TypeScript adds static typing to JavaScript.",
      example: "Define the type of the function's return value to catch errors at compile time.",
    },
    es: {
      word: "type",
      definition:
        "Una clasificacion que define que tipo de valor puede contener una variable y que operaciones se pueden realizar sobre ella. Los tipos comunes incluyen string, number, boolean, array y object. TypeScript agrega tipado estatico a JavaScript.",
      example: "Define the type of the function's return value to catch errors at compile time.",
    },
  },
  {
    slug: "variable",
    category: "programming",
    related: ["constant", "function", "object", "class", "array"],
    en: {
      word: "variable",
      definition:
        "A named storage location in a program that holds a value that can change during execution. Variables have a name, a type (in typed languages), and a value.",
      example: "Declare the variable at the top of the function to make its scope clear.",
    },
    es: {
      word: "variable",
      definition:
        "Una ubicacion de almacenamiento con nombre en un programa que guarda un valor que puede cambiar durante la ejecucion. Las variables tienen un nombre, un tipo (en lenguajes tipados) y un valor.",
      example: "Declare the variable at the top of the function to make its scope clear.",
    },
  },
  {
    slug: "constant",
    category: "programming",
    related: ["variable", "function", "class", "object", "module"],
    en: {
      word: "constant",
      definition:
        "A named value that cannot be changed after it is set. Constants are used for values that should never change, like configuration settings, magic numbers, or fixed limits.",
      example: "Define the timeout as a constant so it is easy to change in one place.",
    },
    es: {
      word: "constant",
      definition:
        "Un valor con nombre que no puede cambiar despues de establecerse. Las constantes se usan para valores que nunca deben cambiar, como configuraciones, numeros magicos o limites fijos.",
      example: "Define the timeout as a constant so it is easy to change in one place.",
    },
  },
  {
    slug: "function",
    category: "programming",
    related: ["method", "class", "variable", "recursion", "module"],
    en: {
      word: "function",
      definition:
        "A named, reusable block of code that performs a specific task. Functions take inputs (parameters), execute logic, and optionally return an output. They are the fundamental unit of code reuse.",
      example: "Extract the validation logic into a function that can be called from multiple places.",
    },
    es: {
      word: "function",
      definition:
        "Un bloque de codigo reutilizable con nombre que realiza una tarea especifica. Las funciones reciben entradas (parametros), ejecutan logica y opcionalmente devuelven una salida. Son la unidad fundamental de reutilizacion de codigo.",
      example:
        "Extract the validation logic into a function that can be called from multiple places.",
    },
  },
  {
    slug: "method",
    category: "programming",
    related: ["function", "class", "object", "interface", "inheritance"],
    en: {
      word: "method",
      definition:
        "A function that belongs to a class or object. Methods define the behavior of objects and can access the object's data through the 'this' or 'self' reference.",
      example: "Call the save() method on the user object to persist the changes to the database.",
    },
    es: {
      word: "method",
      definition:
        "Una funcion que pertenece a una clase u objeto. Los metodos definen el comportamiento de los objetos y pueden acceder a los datos del objeto mediante la referencia 'this' o 'self'.",
      example: "Call the save() method on the user object to persist the changes to the database.",
    },
  },
  {
    slug: "class",
    category: "programming",
    related: ["object", "interface", "inheritance", "encapsulation", "method"],
    en: {
      word: "class",
      definition:
        "A blueprint for creating objects. A class defines the properties (data) and methods (behavior) that its instances will have. Classes are the core building block of object-oriented programming.",
      example: "Define a User class with name, email, and a method to check if the account is active.",
    },
    es: {
      word: "class",
      definition:
        "Un plano para crear objetos. Una clase define las propiedades (datos) y los metodos (comportamiento) que tendran sus instancias. Las clases son el bloque de construccion central de la programacion orientada a objetos.",
      example:
        "Define a User class with name, email, and a method to check if the account is active.",
    },
  },
  {
    slug: "object",
    category: "programming",
    related: ["class", "method", "interface", "inheritance", "variable"],
    en: {
      word: "object",
      definition:
        "An instance of a class. Objects combine data (properties) and behavior (methods) into a single unit. In JavaScript and Python, almost everything is an object.",
      example: "Create an object for each user and call its validate() method before saving.",
    },
    es: {
      word: "object",
      definition:
        "Una instancia de una clase. Los objetos combinan datos (propiedades) y comportamiento (metodos) en una sola unidad. En JavaScript y Python, casi todo es un objeto.",
      example: "Create an object for each user and call its validate() method before saving.",
    },
  },
  {
    slug: "interface",
    category: "programming",
    related: ["class", "object", "inheritance", "encapsulation", "abstraction"],
    en: {
      word: "interface",
      definition:
        "A contract that defines a set of methods and properties that a class must implement. Interfaces define what something can do without specifying how it does it.",
      example: "Define a PaymentProvider interface so you can swap Stripe for PayPal without changing the rest of the code.",
    },
    es: {
      word: "interface",
      definition:
        "Un contrato que define un conjunto de metodos y propiedades que una clase debe implementar. Las interfaces definen lo que algo puede hacer sin especificar como lo hace.",
      example:
        "Define a PaymentProvider interface so you can swap Stripe for PayPal without changing the rest of the code.",
    },
  },
  {
    slug: "binary",
    category: "programming",
    related: ["compiler", "variable", "algorithm", "hash", "runtime"],
    en: {
      word: "binary",
      definition:
        "The base-2 number system that uses only 0 and 1. Computers store and process all data as binary. The term also refers to compiled executable files (as opposed to source code).",
      example: "The compiled binary is 2MB and runs without a runtime dependency.",
    },
    es: {
      word: "binary",
      definition:
        "El sistema numerico en base 2 que usa solo 0 y 1. Las computadoras almacenan y procesan todos los datos en binario. El termino tambien se refiere a archivos ejecutables compilados (a diferencia del codigo fuente).",
      example: "The compiled binary is 2MB and runs without a runtime dependency.",
    },
  },

  // ── oop ──────────────────────────────────────────────────────────────────
  {
    slug: "constructor",
    category: "oop",
    related: ["class", "object", "method", "inheritance", "encapsulation"],
    en: {
      word: "constructor",
      definition:
        "A special method called automatically when a new object is created from a class. The constructor initializes the object's properties and sets up its initial state.",
      example: "The constructor sets the user's name and email when a new User object is created.",
    },
    es: {
      word: "constructor",
      definition:
        "Un metodo especial que se llama automaticamente cuando se crea un nuevo objeto a partir de una clase. El constructor inicializa las propiedades del objeto y establece su estado inicial.",
      example: "The constructor sets the user's name and email when a new User object is created.",
    },
  },
  {
    slug: "override",
    category: "oop",
    related: ["inheritance", "polymorphism", "method", "class", "abstraction"],
    wordForms: [
      {
        form: "override",
        partOfSpeech: "verb (infinitive)",
        en: "To replace a method inherited from a parent class with a new implementation",
        es: "Reemplazar un metodo heredado de una clase padre con una nueva implementacion",
        example: "Override the toString method to return a custom string representation.",
      },
      {
        form: "overridden",
        partOfSpeech: "past participle",
        en: "Already replaced with a new implementation in the child class",
        es: "Ya reemplazado con una nueva implementacion en la clase hija",
        example: "The render method is overridden in each subclass.",
      },
      {
        form: "overriding",
        partOfSpeech: "gerund",
        en: "Providing a new implementation for an inherited method",
        es: "Proporcionando una nueva implementacion para un metodo heredado",
        example: "Overriding the base method lets each subclass behave differently.",
      },
    ],
    en: {
      word: "override",
      definition:
        "To provide a new implementation of a method that already exists in a parent class. The child class version replaces the parent class version when called on an instance of the child class.",
      example: "Override the save method to add validation before writing to the database.",
    },
    es: {
      word: "override",
      definition:
        "Proporcionar una nueva implementacion de un metodo que ya existe en una clase padre. La version de la clase hija reemplaza la version de la clase padre cuando se llama en una instancia de la clase hija.",
      example: "Override the save method to add validation before writing to the database.",
    },
  },
  {
    slug: "overload",
    category: "oop",
    related: ["method", "polymorphism", "class", "parameter", "interface"],
    wordForms: [
      {
        form: "overload",
        partOfSpeech: "verb (infinitive)",
        en: "To define multiple versions of a method with different parameter lists",
        es: "Definir multiples versiones de un metodo con diferentes listas de parametros",
        example: "Overload the format function to accept either a string or a number.",
      },
      {
        form: "overloaded",
        partOfSpeech: "past participle",
        en: "Having multiple implementations with different signatures",
        es: "Teniendo multiples implementaciones con diferentes firmas",
        example: "The constructor is overloaded to accept either an id or a full user object.",
      },
      {
        form: "overloading",
        partOfSpeech: "gerund",
        en: "Defining multiple versions of a method with different signatures",
        es: "Definiendo multiples versiones de un metodo con diferentes firmas",
        example: "Overloading improves usability by letting callers pass different types.",
      },
    ],
    en: {
      word: "overload",
      definition:
        "To define multiple versions of a method or function with the same name but different parameter types or counts. The language picks the right version based on what arguments are passed. TypeScript supports function overloads.",
      example: "Overload the parse function so it accepts both a string and a Buffer.",
    },
    es: {
      word: "overload",
      definition:
        "Definir multiples versiones de un metodo o funcion con el mismo nombre pero diferentes tipos o cantidades de parametros. El lenguaje elige la version correcta segun los argumentos que se pasan. TypeScript admite sobrecargas de funciones.",
      example: "Overload the parse function so it accepts both a string and a Buffer.",
    },
  },
  {
    slug: "inheritance",
    category: "oop",
    related: ["class", "polymorphism", "encapsulation", "abstraction", "method"],
    en: {
      word: "inheritance",
      definition:
        "A mechanism where a class (child class) acquires the properties and methods of another class (parent class). Inheritance promotes code reuse and models 'is-a' relationships.",
      example: "The AdminUser class inherits from User and adds permission management methods.",
    },
    es: {
      word: "inheritance",
      definition:
        "Un mecanismo donde una clase (clase hija) adquiere las propiedades y metodos de otra clase (clase padre). La herencia promueve la reutilizacion de codigo y modela relaciones 'es-un'.",
      example: "The AdminUser class inherits from User and adds permission management methods.",
    },
  },
  {
    slug: "polymorphism",
    category: "oop",
    related: ["inheritance", "class", "interface", "abstraction", "method"],
    en: {
      word: "polymorphism",
      definition:
        "The ability of different objects to respond to the same method call in different ways. Polymorphism lets you write code that works with objects of different types through a common interface.",
      example: "Each payment provider implements the charge() method differently, but you call it the same way thanks to polymorphism.",
    },
    es: {
      word: "polymorphism",
      definition:
        "La capacidad de diferentes objetos de responder a la misma llamada de metodo de diferentes maneras. El polimorfismo te permite escribir codigo que funciona con objetos de diferentes tipos a traves de una interfaz comun.",
      example:
        "Each payment provider implements the charge() method differently, but you call it the same way thanks to polymorphism.",
    },
  },
  {
    slug: "encapsulation",
    category: "oop",
    related: ["class", "inheritance", "abstraction", "interface", "object"],
    en: {
      word: "encapsulation",
      definition:
        "The principle of bundling data and the methods that operate on it within a class, and restricting direct access to some of the class's components. Encapsulation hides internal complexity and exposes only what is needed.",
      example: "Encapsulation means the balance property is private and can only be changed via the deposit() or withdraw() methods.",
    },
    es: {
      word: "encapsulation",
      definition:
        "El principio de agrupar datos y los metodos que operan sobre ellos dentro de una clase, y restringir el acceso directo a algunos de los componentes de la clase. La encapsulacion oculta la complejidad interna y expone solo lo necesario.",
      example:
        "Encapsulation means the balance property is private and can only be changed via the deposit() or withdraw() methods.",
    },
  },
  {
    slug: "abstraction",
    category: "oop",
    related: ["encapsulation", "interface", "inheritance", "polymorphism", "class"],
    en: {
      word: "abstraction",
      definition:
        "The principle of hiding complex implementation details and exposing only the essential features of an object or system. Abstraction lets you work with higher-level concepts without knowing how they are implemented.",
      example: "The database abstraction layer lets you switch from PostgreSQL to MySQL without changing the application code.",
    },
    es: {
      word: "abstraction",
      definition:
        "El principio de ocultar detalles complejos de implementacion y exponer solo las caracteristicas esenciales de un objeto o sistema. La abstraccion te permite trabajar con conceptos de nivel superior sin saber como estan implementados.",
      example:
        "The database abstraction layer lets you switch from PostgreSQL to MySQL without changing the application code.",
    },
  },

  // ── cs ───────────────────────────────────────────────────────────────────
  {
    slug: "heap",
    category: "data-structures",
    related: ["stack", "memory", "pointer", "runtime", "algorithm"],
    en: {
      word: "heap",
      definition:
        "A region of memory used for dynamic allocation. Unlike the stack, objects on the heap persist until they are explicitly freed (or garbage collected). Large objects and those with unknown lifetimes are stored on the heap.",
      example: "Large objects allocated at runtime live on the heap, not the stack.",
    },
    es: {
      word: "heap",
      definition:
        "Una region de memoria usada para la asignacion dinamica. A diferencia del stack, los objetos en el heap persisten hasta que se liberan explicitamente (o el recolector de basura los elimina). Los objetos grandes y los de vida util desconocida se almacenan en el heap.",
      example: "Large objects allocated at runtime live on the heap, not the stack.",
    },
  },
  {
    slug: "linked-list",
    category: "data-structures",
    related: ["node", "array", "list", "tree", "pointer"],
    en: {
      word: "linked list",
      definition:
        "A data structure where each element (node) contains a value and a pointer to the next node. Unlike arrays, linked lists do not need contiguous memory, making insertions and deletions fast but random access slow.",
      example: "A linked list is efficient for inserting elements in the middle but slow for index-based access.",
    },
    es: {
      word: "linked list",
      definition:
        "Una estructura de datos donde cada elemento (nodo) contiene un valor y un puntero al siguiente nodo. A diferencia de los arrays, las listas enlazadas no necesitan memoria contigua, lo que hace rapidas las inserciones y eliminaciones pero lento el acceso aleatorio.",
      example: "A linked list is efficient for inserting elements in the middle but slow for index-based access.",
    },
  },
  {
    slug: "node",
    category: "data-structures",
    related: ["tree", "linked-list", "graph", "pointer", "array"],
    en: {
      word: "node",
      definition:
        "A single element in a data structure such as a tree, linked list, or graph. Each node holds a value and references to connected nodes. The term is also used for Node.js, the JavaScript runtime.",
      example: "Each node in the binary search tree stores a value and pointers to its left and right children.",
    },
    es: {
      word: "node",
      definition:
        "Un elemento unico en una estructura de datos como un arbol, una lista enlazada o un grafo. Cada nodo contiene un valor y referencias a nodos conectados. El termino tambien se usa para Node.js, el runtime de JavaScript.",
      example: "Each node in the binary search tree stores a value and pointers to its left and right children.",
    },
  },
  {
    slug: "set",
    category: "data-structures",
    related: ["array", "list", "dictionary", "hash", "algorithm"],
    en: {
      word: "set",
      definition:
        "A collection of unique values with no duplicates. Sets are useful for membership tests (is this value in the set?) and removing duplicates from a list. Sets do not guarantee order.",
      example: "Use a set to track which user IDs have already been processed.",
    },
    es: {
      word: "set",
      definition:
        "Una coleccion de valores unicos sin duplicados. Los sets son utiles para pruebas de pertenencia (¿esta este valor en el set?) y para eliminar duplicados de una lista. Los sets no garantizan el orden.",
      example: "Use a set to track which user IDs have already been processed.",
    },
  },
  {
    slug: "sorting",
    category: "algorithms",
    related: ["algorithm", "array", "list", "searching", "iteration"],
    en: {
      word: "sorting",
      definition:
        "The process of arranging elements in a specific order, typically ascending or descending. Common sorting algorithms include quicksort, mergesort, and heapsort. Most languages provide a built-in sort function.",
      example: "Sort the results by date descending before returning them to the client.",
    },
    es: {
      word: "sorting",
      definition:
        "El proceso de ordenar elementos en un orden especifico, tipicamente ascendente o descendente. Los algoritmos de ordenamiento comunes incluyen quicksort, mergesort y heapsort. La mayoria de los lenguajes proporcionan una funcion de ordenamiento integrada.",
      example: "Sort the results by date descending before returning them to the client.",
    },
  },
  {
    slug: "searching",
    category: "algorithms",
    related: ["algorithm", "array", "tree", "sorting", "hash"],
    en: {
      word: "searching",
      definition:
        "The process of finding a specific element within a data structure. Linear search checks each element in order. Binary search works on sorted data and is much faster for large datasets.",
      example: "Use binary searching on the sorted array to find the target value in O(log n) time.",
    },
    es: {
      word: "searching",
      definition:
        "El proceso de encontrar un elemento especifico dentro de una estructura de datos. La busqueda lineal verifica cada elemento en orden. La busqueda binaria funciona con datos ordenados y es mucho mas rapida para grandes conjuntos de datos.",
      example: "Use binary searching on the sorted array to find the target value in O(log n) time.",
    },
  },
  {
    slug: "algorithm",
    category: "cs",
    related: ["recursion", "iteration", "array", "tree", "graph"],
    en: {
      word: "algorithm",
      definition:
        "A finite sequence of well-defined instructions for solving a problem. Algorithms are evaluated on their time complexity (how long they take) and space complexity (how much memory they use).",
      example: "The search algorithm runs in O(log n) time because it uses a binary search.",
    },
    es: {
      word: "algorithm",
      definition:
        "Una secuencia finita de instrucciones bien definidas para resolver un problema. Los algoritmos se evaluan por su complejidad temporal (cuanto tiempo tardan) y complejidad espacial (cuanta memoria usan).",
      example: "The search algorithm runs in O(log n) time because it uses a binary search.",
    },
  },
  {
    slug: "recursion",
    category: "cs",
    related: ["algorithm", "iteration", "stack", "tree", "function"],
    wordForms: [
      {
        form: "recurse",
        partOfSpeech: "verb (infinitive)",
        en: "To call a function from within itself",
        es: "Llamar a una funcion desde dentro de si misma",
        example: "The function recurses until the base case is reached.",
      },
      {
        form: "recursive",
        partOfSpeech: "adjective",
        en: "Describing a function or process that calls itself",
        es: "Que describe una funcion o proceso que se llama a si mismo",
        example: "Use a recursive approach to traverse the tree.",
      },
      {
        form: "recursively",
        partOfSpeech: "adverb",
        en: "In a manner that involves calling itself",
        es: "De manera que involucra llamarse a si mismo",
        example: "The function calls itself recursively until n equals 0.",
      },
    ],
    en: {
      word: "recursion",
      definition:
        "A technique where a function calls itself to solve a smaller version of the same problem. Every recursive function needs a base case to stop the recursion; otherwise, it runs forever and causes a stack overflow.",
      example: "Use recursion to traverse the directory tree and find all files with a .log extension.",
    },
    es: {
      word: "recursion",
      definition:
        "Una tecnica donde una funcion se llama a si misma para resolver una version mas pequena del mismo problema. Toda funcion recursiva necesita un caso base para detener la recursion; de lo contrario, se ejecuta para siempre y causa un stack overflow.",
      example:
        "Use recursion to traverse the directory tree and find all files with a .log extension.",
    },
  },
  {
    slug: "iteration",
    category: "cs",
    related: ["recursion", "algorithm", "array", "list", "function"],
    wordForms: [
      {
        form: "iterate",
        partOfSpeech: "verb (infinitive)",
        en: "To repeat a process for each element in a collection",
        es: "Repetir un proceso para cada elemento de una coleccion",
        example: "Iterate over the array to find the maximum value.",
      },
      {
        form: "iterated",
        partOfSpeech: "past tense",
        en: "Already processed each element in sequence",
        es: "Ya procesado cada elemento en secuencia",
        example: "We iterated over all the records and updated each one.",
      },
      {
        form: "iterating",
        partOfSpeech: "gerund",
        en: "In the process of going through a collection one element at a time",
        es: "En proceso de recorrer una coleccion elemento a elemento",
        example: "Iterating over a million rows takes time.",
      },
    ],
    en: {
      word: "iteration",
      definition:
        "The process of repeating a set of operations for each item in a collection. Iteration uses loops (for, while) to process arrays, lists, and other data structures one element at a time.",
      example: "Use iteration instead of recursion for processing large lists to avoid stack overflow.",
    },
    es: {
      word: "iteration",
      definition:
        "El proceso de repetir un conjunto de operaciones para cada elemento de una coleccion. La iteracion usa bucles (for, while) para procesar arrays, listas y otras estructuras de datos elemento a elemento.",
      example:
        "Use iteration instead of recursion for processing large lists to avoid stack overflow.",
    },
  },
  {
    slug: "array",
    category: "data-structures",
    related: ["list", "tuple", "stack", "dictionary", "iteration"],
    en: {
      word: "array",
      definition:
        "An ordered, indexed collection of elements of the same type stored in contiguous memory. Arrays provide O(1) access to elements by index. In many languages, arrays have a fixed size.",
      example: "Store the test scores in an array and iterate over it to calculate the average.",
    },
    es: {
      word: "array",
      definition:
        "Una coleccion ordenada e indexada de elementos del mismo tipo almacenados en memoria contigua. Los arrays proporcionan acceso O(1) a los elementos por indice. En muchos lenguajes, los arrays tienen un tamano fijo.",
      example: "Store the test scores in an array and iterate over it to calculate the average.",
    },
  },
  {
    slug: "list",
    category: "data-structures",
    related: ["array", "tuple", "stack", "dictionary", "iteration"],
    en: {
      word: "list",
      definition:
        "An ordered collection of elements that can grow or shrink dynamically. In Python, a list is the standard mutable sequence. Unlike arrays in some languages, lists can hold elements of different types.",
      example: "Add each result to the list as you process the records.",
    },
    es: {
      word: "list",
      definition:
        "Una coleccion ordenada de elementos que puede crecer o reducirse dinamicamente. En Python, la lista es la secuencia mutable estandar. A diferencia de los arrays en algunos lenguajes, las listas pueden contener elementos de diferentes tipos.",
      example: "Add each result to the list as you process the records.",
    },
  },
  {
    slug: "dictionary",
    category: "data-structures",
    related: ["hash", "array", "list", "object", "json"],
    en: {
      word: "dictionary",
      definition:
        "A data structure that stores key-value pairs. Dictionaries provide fast lookups by key. They are called 'dict' in Python, 'HashMap' in Java, and 'object' or 'Map' in JavaScript.",
      example: "Use a dictionary to map each user ID to their profile data for O(1) lookup.",
    },
    es: {
      word: "dictionary",
      definition:
        "Una estructura de datos que almacena pares clave-valor. Los diccionarios proporcionan busquedas rapidas por clave. Se llaman 'dict' en Python, 'HashMap' en Java y 'object' o 'Map' en JavaScript.",
      example: "Use a dictionary to map each user ID to their profile data for O(1) lookup.",
    },
  },
  {
    slug: "tuple",
    category: "data-structures",
    related: ["array", "list", "dictionary", "variable", "function"],
    en: {
      word: "tuple",
      definition:
        "An ordered, immutable collection of elements. Tuples cannot be changed after creation. They are used when you need a fixed grouping of values, like coordinates (x, y) or a function returning multiple values.",
      example: "Return a tuple of (success, error_message) so the caller knows both the result and the reason.",
    },
    es: {
      word: "tuple",
      definition:
        "Una coleccion ordenada e inmutable de elementos. Las tuplas no pueden cambiarse despues de crearse. Se usan cuando necesitas una agrupacion fija de valores, como coordenadas (x, y) o una funcion que devuelve multiples valores.",
      example:
        "Return a tuple of (success, error_message) so the caller knows both the result and the reason.",
    },
  },
  {
    slug: "stack",
    category: "data-structures",
    related: ["recursion", "array", "list", "queue", "algorithm"],
    en: {
      word: "stack",
      definition:
        "A data structure that follows Last-In, First-Out (LIFO) order. Elements are pushed onto the top and popped from the top. The call stack used by programming languages is a real-world example.",
      example: "The undo feature uses a stack to track each change so you can pop them in reverse order.",
    },
    es: {
      word: "stack",
      definition:
        "Una estructura de datos que sigue el orden Last-In, First-Out (LIFO, ultimo en entrar, primero en salir). Los elementos se apilan en la cima y se extraen de la cima. El call stack usado por los lenguajes de programacion es un ejemplo del mundo real.",
      example:
        "The undo feature uses a stack to track each change so you can pop them in reverse order.",
    },
  },
  {
    slug: "tree",
    category: "data-structures",
    related: ["graph", "algorithm", "recursion", "array", "pointer"],
    en: {
      word: "tree",
      definition:
        "A hierarchical data structure made of nodes, where each node has a value and references to child nodes. Trees are used for file systems, HTML DOM, binary search trees, and more.",
      example: "Traverse the DOM tree to find all elements with the data-testid attribute.",
    },
    es: {
      word: "tree",
      definition:
        "Una estructura de datos jerarquica formada por nodos, donde cada nodo tiene un valor y referencias a nodos hijos. Los arboles se usan para sistemas de archivos, DOM HTML, arboles de busqueda binaria y mas.",
      example: "Traverse the DOM tree to find all elements with the data-testid attribute.",
    },
  },
  {
    slug: "graph",
    category: "data-structures",
    related: ["tree", "algorithm", "array", "recursion", "pointer"],
    en: {
      word: "graph",
      definition:
        "A data structure consisting of nodes (vertices) connected by edges. Graphs model relationships like social networks, road maps, and dependency trees. Unlike trees, graphs can have cycles.",
      example: "Model the dependency graph to find circular imports in the codebase.",
    },
    es: {
      word: "graph",
      definition:
        "Una estructura de datos que consiste en nodos (vertices) conectados por aristas. Los grafos modelan relaciones como redes sociales, mapas de carreteras y arboles de dependencias. A diferencia de los arboles, los grafos pueden tener ciclos.",
      example: "Model the dependency graph to find circular imports in the codebase.",
    },
  },
  {
    slug: "hash",
    category: "cs",
    related: ["dictionary", "encryption", "algorithm", "array", "pointer"],
    en: {
      word: "hash",
      definition:
        "The output of a hash function, which converts an input of any size into a fixed-size value. Hashes are used in hash tables (for fast lookups), checksums, and cryptographic functions (for password storage).",
      example: "Store the password hash, not the plain text password, so a database breach does not expose user passwords.",
    },
    es: {
      word: "hash",
      definition:
        "La salida de una funcion hash, que convierte una entrada de cualquier tamano en un valor de tamano fijo. Los hashes se usan en tablas hash (para busquedas rapidas), checksums y funciones criptograficas (para almacenar contrasenas).",
      example:
        "Store the password hash, not the plain text password, so a database breach does not expose user passwords.",
    },
  },
  {
    slug: "pointer",
    category: "cs",
    related: ["variable", "array", "tree", "graph", "runtime"],
    en: {
      word: "pointer",
      definition:
        "A variable that stores the memory address of another variable. Pointers are central to languages like C and C++. In higher-level languages, references serve a similar purpose without direct memory manipulation.",
      example: "The null pointer exception means you are trying to access memory through a pointer that holds no address.",
    },
    es: {
      word: "pointer",
      definition:
        "Una variable que almacena la direccion de memoria de otra variable. Los punteros son centrales en lenguajes como C y C++. En lenguajes de alto nivel, las referencias cumplen un proposito similar sin manipulacion directa de memoria.",
      example:
        "The null pointer exception means you are trying to access memory through a pointer that holds no address.",
    },
  },

  // ── testing ──────────────────────────────────────────────────────────────
  {
    slug: "assertion",
    category: "testing",
    related: ["unit-test", "test-case", "coverage", "mock", "stub"],
    en: {
      word: "assertion",
      definition:
        "A statement in a test that checks whether a condition is true. If the assertion fails, the test fails. Assertions express the expected behavior of the code under test.",
      example: "Add an assertion to verify that the function returns 404 when the user does not exist.",
    },
    es: {
      word: "assertion",
      definition:
        "Una sentencia en un test que verifica si una condicion es verdadera. Si la assertion falla, el test falla. Las assertions expresan el comportamiento esperado del codigo bajo prueba.",
      example: "Add an assertion to verify that the function returns 404 when the user does not exist.",
    },
  },
  {
    slug: "coverage",
    category: "testing",
    related: ["unit-test", "integration-test", "assertion", "test-suite", "end-to-end-test"],
    en: {
      word: "coverage",
      definition:
        "A metric that measures how much of the source code is executed by the test suite. High coverage does not guarantee bug-free code, but low coverage means large portions of the code are untested.",
      example: "The team requires at least 80% test coverage before merging a pull request.",
    },
    es: {
      word: "coverage",
      definition:
        "Una metrica que mide cuanto del codigo fuente es ejecutado por el suite de tests. Una cobertura alta no garantiza un codigo libre de bugs, pero una cobertura baja significa que grandes porciones del codigo no estan probadas.",
      example: "The team requires at least 80% test coverage before merging a pull request.",
    },
  },
  {
    slug: "integration-test",
    category: "testing",
    related: ["unit-test", "end-to-end-test", "mock", "coverage", "assertion"],
    en: {
      word: "integration test",
      definition:
        "A test that verifies that multiple components or services work correctly together. Integration tests sit between unit tests (single component) and end-to-end tests (full system). They often involve a real database or API.",
      example: "Write an integration test to verify that the user creation endpoint stores data in the database.",
    },
    es: {
      word: "integration test",
      definition:
        "Un test que verifica que multiples componentes o servicios funcionan correctamente juntos. Los tests de integracion se situan entre los tests unitarios (componente unico) y los tests end-to-end (sistema completo). A menudo involucran una base de datos o API real.",
      example: "Write an integration test to verify that the user creation endpoint stores data in the database.",
    },
  },
  {
    slug: "mock",
    category: "testing",
    related: ["stub", "unit-test", "assertion", "integration-test", "dependency"],
    wordForms: [
      {
        form: "mock",
        partOfSpeech: "noun",
        en: "A fake object used in tests to replace a real dependency",
        es: "Un objeto falso usado en tests para reemplazar una dependencia real",
        example: "Use a mock for the email service so tests do not send real emails.",
      },
      {
        form: "mock",
        partOfSpeech: "verb (infinitive)",
        en: "To replace a real dependency with a fake one in tests",
        es: "Reemplazar una dependencia real con una falsa en los tests",
        example: "Mock the payment API to avoid charging real cards during testing.",
      },
      {
        form: "mocked",
        partOfSpeech: "past tense",
        en: "Already replaced with a fake object for testing",
        es: "Ya reemplazado con un objeto falso para las pruebas",
        example: "The database calls are mocked so the test runs without a real database.",
      },
      {
        form: "mocking",
        partOfSpeech: "gerund",
        en: "The act of replacing real dependencies with fakes in tests",
        es: "El acto de reemplazar dependencias reales con falsas en los tests",
        example: "Mocking external services keeps unit tests fast and predictable.",
      },
    ],
    en: {
      word: "mock",
      definition:
        "A fake object used in tests to replace a real dependency. Mocks let you test a component in isolation, control what the dependency returns, and verify how the component interacts with it.",
      example: "Mock the external API so the test passes without making a real network call.",
    },
    es: {
      word: "mock",
      definition:
        "Un objeto falso usado en tests para reemplazar una dependencia real. Los mocks te permiten probar un componente en aislamiento, controlar lo que devuelve la dependencia y verificar como interactua el componente con ella.",
      example: "Mock the external API so the test passes without making a real network call.",
    },
  },
  {
    slug: "stub",
    category: "testing",
    related: ["mock", "unit-test", "assertion", "integration-test", "dependency"],
    en: {
      word: "stub",
      definition:
        "A simplified fake implementation of a dependency used in tests. Unlike a full mock, a stub just returns preset data without verifying how it was called. Stubs replace complex or slow components with simple ones.",
      example: "Use a stub that always returns the same user object instead of querying the database.",
    },
    es: {
      word: "stub",
      definition:
        "Una implementacion falsa simplificada de una dependencia usada en tests. A diferencia de un mock completo, un stub simplemente devuelve datos predefinidos sin verificar como fue llamado. Los stubs reemplazan componentes complejos o lentos con otros simples.",
      example: "Use a stub that always returns the same user object instead of querying the database.",
    },
  },
  {
    slug: "test-case",
    category: "testing",
    related: ["assertion", "unit-test", "test-suite", "coverage", "mock"],
    en: {
      word: "test case",
      definition:
        "A single, focused test that verifies one specific behavior or scenario. A good test case has a clear description, sets up the necessary state, calls the code under test, and asserts the expected outcome.",
      example: "Write a test case for the edge case where the input is an empty string.",
    },
    es: {
      word: "test case",
      definition:
        "Un test unico y enfocado que verifica un comportamiento o escenario especifico. Un buen test case tiene una descripcion clara, establece el estado necesario, llama al codigo bajo prueba y verifica el resultado esperado.",
      example: "Write a test case for the edge case where the input is an empty string.",
    },
  },
  {
    slug: "test-suite",
    category: "testing",
    related: ["test-case", "coverage", "unit-test", "integration-test", "ci"],
    en: {
      word: "test suite",
      definition:
        "A collection of test cases grouped together, usually for a specific module, feature, or component. Running the full test suite confirms that nothing is broken across the codebase.",
      example: "The test suite for the auth module has 42 test cases covering login, logout, and password reset.",
    },
    es: {
      word: "test suite",
      definition:
        "Una coleccion de test cases agrupados, generalmente para un modulo, funcionalidad o componente especifico. Ejecutar el suite de tests completo confirma que nada esta roto en todo el codigo.",
      example: "The test suite for the auth module has 42 test cases covering login, logout, and password reset.",
    },
  },
  {
    slug: "unit-test",
    category: "testing",
    related: ["integration-test", "end-to-end-test", "assertion", "mock", "coverage"],
    en: {
      word: "unit test",
      definition:
        "A test that verifies a single, isolated unit of code (a function, method, or class) in isolation from other components. Unit tests are fast, easy to write, and catch bugs early in development.",
      example: "Write a unit test for the calculateDiscount function to cover the edge cases.",
    },
    es: {
      word: "unit test",
      definition:
        "Un test que verifica una sola unidad de codigo aislada (una funcion, metodo o clase) sin depender de otros componentes. Los tests unitarios son rapidos, faciles de escribir y detectan bugs temprano en el desarrollo.",
      example: "Write a unit test for the calculateDiscount function to cover the edge cases.",
    },
  },
  {
    slug: "end-to-end-test",
    category: "testing",
    related: ["integration-test", "unit-test", "coverage", "assertion", "ci"],
    en: {
      word: "end-to-end test",
      definition:
        "A test that simulates real user behavior from start to finish through the entire system: UI, API, and database. End-to-end tests catch bugs that unit and integration tests miss but are slower to run.",
      example: "The end-to-end test opens the browser, logs in, and verifies the dashboard loads correctly.",
    },
    es: {
      word: "end-to-end test",
      definition:
        "Un test que simula el comportamiento real del usuario de principio a fin a traves de todo el sistema: UI, API y base de datos. Los tests end-to-end detectan bugs que los tests unitarios y de integracion no capturan pero son mas lentos de ejecutar.",
      example: "The end-to-end test opens the browser, logs in, and verifies the dashboard loads correctly.",
    },
  },

  // ── frontend ─────────────────────────────────────────────────────────────
  {
    slug: "css",
    category: "frontend",
    related: ["html", "dom", "component", "rendering", "framework"],
    en: {
      word: "CSS",
      definition:
        "Cascading Style Sheets. The language used to describe the visual presentation of HTML documents. CSS controls layout, colors, fonts, spacing, and responsive behavior.",
      example: "Use CSS Flexbox to center the card vertically and horizontally.",
    },
    es: {
      word: "CSS",
      definition:
        "Cascading Style Sheets (Hojas de Estilo en Cascada). El lenguaje usado para describir la presentacion visual de documentos HTML. CSS controla el layout, los colores, las fuentes, el espaciado y el comportamiento responsivo.",
      example: "Use CSS Flexbox to center the card vertically and horizontally.",
    },
  },
  {
    slug: "dom",
    category: "frontend",
    related: ["html", "css", "rendering", "hydration", "component"],
    en: {
      word: "DOM",
      definition:
        "Document Object Model. A tree representation of an HTML page that the browser creates when it parses HTML. JavaScript can read and modify the DOM to change what the user sees without reloading the page.",
      example: "The framework updates the DOM automatically when the component's state changes.",
    },
    es: {
      word: "DOM",
      definition:
        "Document Object Model (Modelo de Objeto de Documento). Una representacion en arbol de una pagina HTML que el navegador crea al analizar el HTML. JavaScript puede leer y modificar el DOM para cambiar lo que ve el usuario sin recargar la pagina.",
      example: "The framework updates the DOM automatically when the component's state changes.",
    },
  },
  {
    slug: "html",
    category: "frontend",
    related: ["css", "dom", "jsx", "rendering", "component"],
    en: {
      word: "HTML",
      definition:
        "HyperText Markup Language. The standard markup language for structuring content on the web. HTML uses elements (tags) to define headings, paragraphs, links, images, forms, and other content.",
      example: "Use semantic HTML elements like article and section instead of generic div tags.",
    },
    es: {
      word: "HTML",
      definition:
        "HyperText Markup Language (Lenguaje de Marcado de Hipertexto). El lenguaje de marcado estandar para estructurar contenido en la web. HTML usa elementos (etiquetas) para definir encabezados, parrafos, enlaces, imagenes, formularios y otro contenido.",
      example: "Use semantic HTML elements like article and section instead of generic div tags.",
    },
  },
  {
    slug: "jsx",
    category: "frontend",
    related: ["react", "component", "html", "rendering", "state"],
    en: {
      word: "JSX",
      definition:
        "JavaScript XML. A syntax extension for JavaScript that lets you write HTML-like code inside JavaScript. JSX is used in React to describe what the UI should look like and is compiled to plain JavaScript function calls.",
      example: "JSX lets you write the button element directly in the component file instead of using createElement calls.",
    },
    es: {
      word: "JSX",
      definition:
        "JavaScript XML. Una extension de sintaxis para JavaScript que permite escribir codigo similar a HTML dentro de JavaScript. JSX se usa en React para describir como debe verse la UI y se compila a llamadas a funciones JavaScript normales.",
      example: "JSX lets you write the button element directly in the component file instead of using createElement calls.",
    },
  },
  {
    slug: "react",
    category: "frontend",
    related: ["jsx", "component", "state", "props", "rendering"],
    en: {
      word: "React",
      definition:
        "A JavaScript library for building user interfaces. React uses components, a virtual DOM, and a declarative model where you describe what the UI should look like and React updates the real DOM efficiently.",
      example: "Build the form as a React component so it can be reused across the application.",
    },
    es: {
      word: "React",
      definition:
        "Una libreria de JavaScript para construir interfaces de usuario. React usa componentes, un DOM virtual y un modelo declarativo donde describes como debe verse la UI y React actualiza el DOM real de forma eficiente.",
      example: "Build the form as a React component so it can be reused across the application.",
    },
  },
  {
    slug: "component",
    category: "frontend",
    related: ["react", "props", "state", "rendering", "jsx"],
    en: {
      word: "component",
      definition:
        "A self-contained, reusable piece of UI that combines structure (HTML), style (CSS), and behavior (JavaScript). Components receive data through props and manage their own state. They are the building blocks of modern frontend frameworks.",
      example: "Create a Button component that accepts a label and an onClick prop.",
    },
    es: {
      word: "component",
      definition:
        "Una pieza de UI autocontenida y reutilizable que combina estructura (HTML), estilo (CSS) y comportamiento (JavaScript). Los componentes reciben datos a traves de props y gestionan su propio estado. Son los bloques de construccion de los frameworks frontend modernos.",
      example: "Create a Button component that accepts a label and an onClick prop.",
    },
  },
  {
    slug: "props",
    category: "frontend",
    related: ["component", "state", "react", "jsx", "rendering"],
    en: {
      word: "props",
      definition:
        "Short for 'properties'. The inputs passed to a React component from its parent. Props are read-only inside the component and allow parent components to configure or pass data to children.",
      example: "Pass the user's name as a prop to the ProfileCard component.",
    },
    es: {
      word: "props",
      definition:
        "Abreviacion de 'properties' (propiedades). Las entradas que se pasan a un componente React desde su padre. Las props son de solo lectura dentro del componente y permiten que los componentes padre configuren o pasen datos a los hijos.",
      example: "Pass the user's name as a prop to the ProfileCard component.",
    },
  },
  {
    slug: "state",
    category: "frontend",
    related: ["component", "props", "react", "rendering", "hook"],
    en: {
      word: "state",
      definition:
        "Data managed inside a component that can change over time. When state changes, React re-renders the component. State is private to the component unless it is lifted up or shared through context.",
      example: "Use state to track whether the dropdown menu is open or closed.",
    },
    es: {
      word: "state",
      definition:
        "Datos gestionados dentro de un componente que pueden cambiar con el tiempo. Cuando el estado cambia, React vuelve a renderizar el componente. El estado es privado del componente a menos que se eleve o se comparta a traves del contexto.",
      example: "Use state to track whether the dropdown menu is open or closed.",
    },
  },
  {
    slug: "rendering",
    category: "frontend",
    related: ["component", "dom", "hydration", "react", "state"],
    en: {
      word: "rendering",
      definition:
        "The process of generating HTML or updating the DOM from a component. Client-side rendering runs in the browser. Server-side rendering generates HTML on the server. Both approaches have trade-offs in performance and SEO.",
      example: "Server-side rendering improves initial load time by sending HTML directly to the browser.",
    },
    es: {
      word: "rendering",
      definition:
        "El proceso de generar HTML o actualizar el DOM a partir de un componente. El renderizado del lado del cliente se ejecuta en el navegador. El renderizado del lado del servidor genera HTML en el servidor. Ambos enfoques tienen compromisos en rendimiento y SEO.",
      example: "Server-side rendering improves initial load time by sending HTML directly to the browser.",
    },
  },
  {
    slug: "hydration",
    category: "frontend",
    related: ["rendering", "dom", "react", "component", "state"],
    en: {
      word: "hydration",
      definition:
        "The process where a JavaScript framework takes over a server-rendered HTML page and makes it interactive by attaching event listeners and initializing state. Hydration bridges server-side rendering and client-side interactivity.",
      example: "Hydration errors occur when the server-rendered HTML does not match what React expects to render.",
    },
    es: {
      word: "hydration",
      definition:
        "El proceso en el que un framework de JavaScript toma el control de una pagina HTML renderizada en el servidor y la hace interactiva adjuntando listeners de eventos e inicializando el estado. La hidratacion une el renderizado del lado del servidor con la interactividad del lado del cliente.",
      example: "Hydration errors occur when the server-rendered HTML does not match what React expects to render.",
    },
  },

  // ── backend ───────────────────────────────────────────────────────────────
  {
    slug: "controller",
    category: "backend",
    related: ["endpoint", "route", "middleware", "service", "api"],
    en: {
      word: "controller",
      definition:
        "A class or module responsible for handling incoming requests, calling the appropriate service or business logic, and returning a response. Controllers sit between the routing layer and the service layer.",
      example: "The UserController handles all requests to /api/users and delegates to the UserService.",
    },
    es: {
      word: "controller",
      definition:
        "Una clase o modulo responsable de manejar las solicitudes entrantes, llamar al servicio o logica de negocio apropiada y devolver una respuesta. Los controllers se situan entre la capa de enrutamiento y la capa de servicios.",
      example: "The UserController handles all requests to /api/users and delegates to the UserService.",
    },
  },
  {
    slug: "endpoint",
    category: "backend",
    related: ["route", "api", "controller", "rest", "http"],
    en: {
      word: "endpoint",
      definition:
        "A specific URL in an API that accepts requests and returns responses. Each endpoint typically corresponds to one resource or action. For example, POST /api/users is an endpoint to create a user.",
      example: "Add a new endpoint to expose the report-generation feature to the frontend.",
    },
    es: {
      word: "endpoint",
      definition:
        "Una URL especifica en una API que acepta solicitudes y devuelve respuestas. Cada endpoint corresponde tipicamente a un recurso o accion. Por ejemplo, POST /api/users es un endpoint para crear un usuario.",
      example: "Add a new endpoint to expose the report-generation feature to the frontend.",
    },
  },
  {
    slug: "serializer",
    category: "backend",
    related: ["schema", "api", "json", "validation", "controller"],
    en: {
      word: "serializer",
      definition:
        "A component that converts data between internal representations (like database objects) and formats suitable for transmission (like JSON). Serializers also control which fields are exposed in API responses.",
      example: "The serializer strips the password hash before sending the user object to the client.",
    },
    es: {
      word: "serializer",
      definition:
        "Un componente que convierte datos entre representaciones internas (como objetos de base de datos) y formatos aptos para la transmision (como JSON). Los serializers tambien controlan que campos se exponen en las respuestas de la API.",
      example: "The serializer strips the password hash before sending the user object to the client.",
    },
  },
  {
    slug: "validation",
    category: "backend",
    related: ["serializer", "schema", "endpoint", "error", "middleware"],
    en: {
      word: "validation",
      definition:
        "The process of checking that input data meets the expected format, type, and constraints before processing it. Validation should happen at the system boundary (API layer) to reject bad data early.",
      example: "Add validation to ensure the email field is a valid address before saving to the database.",
    },
    es: {
      word: "validation",
      definition:
        "El proceso de verificar que los datos de entrada cumplen el formato, tipo y restricciones esperados antes de procesarlos. La validacion debe ocurrir en el limite del sistema (capa de API) para rechazar datos incorrectos temprano.",
      example: "Add validation to ensure the email field is a valid address before saving to the database.",
    },
  },

  // ── cloud ─────────────────────────────────────────────────────────────────
  {
    slug: "aws",
    category: "cloud",
    related: ["azure", "gcp", "serverless", "lambda", "bucket"],
    en: {
      word: "AWS",
      definition:
        "Amazon Web Services. The most widely used cloud platform, offering over 200 services including compute (EC2), storage (S3), databases (RDS), and serverless functions (Lambda).",
      example: "The application is deployed on AWS using ECS for containers and RDS for the database.",
    },
    es: {
      word: "AWS",
      definition:
        "Amazon Web Services. La plataforma cloud mas ampliamente utilizada, que ofrece mas de 200 servicios incluyendo computo (EC2), almacenamiento (S3), bases de datos (RDS) y funciones serverless (Lambda).",
      example: "The application is deployed on AWS using ECS for containers and RDS for the database.",
    },
  },
  {
    slug: "azure",
    category: "cloud",
    related: ["aws", "gcp", "serverless", "instance", "region"],
    en: {
      word: "Azure",
      definition:
        "Microsoft Azure. Microsoft's cloud computing platform, offering services for compute, analytics, storage, and networking. Azure is popular in enterprise environments, especially those already using Microsoft products.",
      example: "The team uses Azure DevOps for CI/CD and Azure Blob Storage for file uploads.",
    },
    es: {
      word: "Azure",
      definition:
        "Microsoft Azure. La plataforma de computacion en la nube de Microsoft, que ofrece servicios de computo, analitica, almacenamiento y redes. Azure es popular en entornos empresariales, especialmente los que ya usan productos de Microsoft.",
      example: "The team uses Azure DevOps for CI/CD and Azure Blob Storage for file uploads.",
    },
  },
  {
    slug: "gcp",
    category: "cloud",
    related: ["aws", "azure", "serverless", "instance", "region"],
    en: {
      word: "GCP",
      definition:
        "Google Cloud Platform. Google's cloud computing services, including compute (Compute Engine), storage (Cloud Storage), databases (Cloud SQL), and machine learning tools. Known for its data analytics and Kubernetes capabilities.",
      example: "The data pipeline runs on GCP using BigQuery for analytics and Cloud Functions for event processing.",
    },
    es: {
      word: "GCP",
      definition:
        "Google Cloud Platform. Los servicios de computacion en la nube de Google, incluyendo computo (Compute Engine), almacenamiento (Cloud Storage), bases de datos (Cloud SQL) y herramientas de machine learning. Conocido por sus capacidades de analitica de datos y Kubernetes.",
      example: "The data pipeline runs on GCP using BigQuery for analytics and Cloud Functions for event processing.",
    },
  },
  {
    slug: "bucket",
    category: "cloud",
    related: ["aws", "gcp", "azure", "registry", "serverless"],
    en: {
      word: "bucket",
      definition:
        "A storage container in cloud platforms (like AWS S3 or Google Cloud Storage) for storing files, images, and other objects. Buckets are scalable, durable, and accessible via HTTP.",
      example: "Upload user profile images to the S3 bucket and store the URL in the database.",
    },
    es: {
      word: "bucket",
      definition:
        "Un contenedor de almacenamiento en plataformas cloud (como AWS S3 o Google Cloud Storage) para almacenar archivos, imagenes y otros objetos. Los buckets son escalables, duraderos y accesibles via HTTP.",
      example: "Upload user profile images to the S3 bucket and store the URL in the database.",
    },
  },
  {
    slug: "instance",
    category: "cloud",
    related: ["virtual-machine", "server", "aws", "scaling", "pod"],
    en: {
      word: "instance",
      definition:
        "A running virtual machine or compute resource in a cloud environment. You can spin up or terminate instances on demand and pay only for what you use. Also used in OOP to mean a specific object created from a class.",
      example: "Add a second instance to handle the increased traffic during peak hours.",
    },
    es: {
      word: "instance",
      definition:
        "Una maquina virtual o recurso de computo en ejecucion en un entorno cloud. Puedes iniciar o terminar instancias a demanda y pagar solo por lo que usas. Tambien se usa en POO para referirse a un objeto especifico creado a partir de una clase.",
      example: "Add a second instance to handle the increased traffic during peak hours.",
    },
  },
  {
    slug: "lambda",
    category: "cloud",
    related: ["serverless", "aws", "function", "ci-cd", "scaling"],
    en: {
      word: "Lambda",
      definition:
        "AWS Lambda is a serverless compute service that runs code in response to events without provisioning or managing servers. You pay only when the function runs. Also used generically for serverless functions across cloud providers.",
      example: "Use a Lambda to resize images automatically when they are uploaded to S3.",
    },
    es: {
      word: "Lambda",
      definition:
        "AWS Lambda es un servicio de computo serverless que ejecuta codigo en respuesta a eventos sin aprovisionar ni gestionar servidores. Solo pagas cuando la funcion se ejecuta. Tambien se usa de forma generica para funciones serverless en diferentes proveedores cloud.",
      example: "Use a Lambda to resize images automatically when they are uploaded to S3.",
    },
  },
  {
    slug: "region",
    category: "cloud",
    related: ["aws", "azure", "gcp", "instance", "latency"],
    en: {
      word: "region",
      definition:
        "A geographic area where a cloud provider operates data centers. Choosing the right region reduces latency for your users and helps meet data residency requirements. Examples: us-east-1 (AWS), westeurope (Azure).",
      example: "Deploy to the eu-west-1 region to keep European user data within the EU.",
    },
    es: {
      word: "region",
      definition:
        "Un area geografica donde un proveedor cloud opera centros de datos. Elegir la region correcta reduce la latencia para tus usuarios y ayuda a cumplir los requisitos de residencia de datos. Ejemplos: us-east-1 (AWS), westeurope (Azure).",
      example: "Deploy to the eu-west-1 region to keep European user data within the EU.",
    },
  },
  {
    slug: "serverless",
    category: "cloud",
    related: ["lambda", "aws", "gcp", "azure", "scaling"],
    en: {
      word: "serverless",
      definition:
        "A cloud execution model where the provider manages the infrastructure automatically. You write functions that run in response to events, without managing servers, scaling, or provisioning. You pay only for execution time.",
      example: "The image processing job is serverless: it triggers on file upload and scales automatically.",
    },
    es: {
      word: "serverless",
      definition:
        "Un modelo de ejecucion en la nube donde el proveedor gestiona la infraestructura automaticamente. Escribes funciones que se ejecutan en respuesta a eventos, sin gestionar servidores, escalado ni aprovisionamiento. Solo pagas por el tiempo de ejecucion.",
      example: "The image processing job is serverless: it triggers on file upload and scales automatically.",
    },
  },

  // ── agile ─────────────────────────────────────────────────────────────────
  {
    slug: "backlog",
    category: "agile",
    related: ["sprint", "ticket", "story", "task", "milestone"],
    en: {
      word: "backlog",
      definition:
        "An ordered list of work items (features, bugs, tasks) that a team plans to work on. The product backlog contains everything; the sprint backlog contains only the items chosen for the current sprint.",
      example: "Prioritize the backlog before the sprint planning meeting.",
    },
    es: {
      word: "backlog",
      definition:
        "Una lista ordenada de elementos de trabajo (funcionalidades, bugs, tareas) que un equipo planea abordar. El backlog del producto contiene todo; el backlog del sprint contiene solo los elementos elegidos para el sprint actual.",
      example: "Prioritize the backlog before the sprint planning meeting.",
    },
  },
  {
    slug: "blocker",
    category: "agile",
    related: ["standup", "issue", "ticket", "sprint", "task"],
    en: {
      word: "blocker",
      definition:
        "An obstacle that prevents a developer or team from making progress on a task. Blockers are raised in standups and must be resolved before the dependent work can continue.",
      example: "I have a blocker: I need access to the staging database before I can test this.",
    },
    es: {
      word: "blocker",
      definition:
        "Un obstaculo que impide a un desarrollador o equipo avanzar en una tarea. Los blockers se mencionan en los standups y deben resolverse antes de que el trabajo dependiente pueda continuar.",
      example: "I have a blocker: I need access to the staging database before I can test this.",
    },
  },
  {
    slug: "deadline",
    category: "agile",
    related: ["milestone", "sprint", "estimate", "requirement", "stakeholder"],
    en: {
      word: "deadline",
      definition:
        "The date by which a task, feature, or project must be completed. Missing a deadline often has business or contractual consequences. Clear deadlines help teams prioritize and plan.",
      example: "The deadline for this feature is the end of the month because of the product launch.",
    },
    es: {
      word: "deadline",
      definition:
        "La fecha limite en que una tarea, funcionalidad o proyecto debe completarse. Incumplir un deadline a menudo tiene consecuencias comerciales o contractuales. Los deadlines claros ayudan a los equipos a priorizar y planificar.",
      example: "The deadline for this feature is the end of the month because of the product launch.",
    },
  },
  {
    slug: "estimate",
    category: "agile",
    related: ["story-points", "sprint", "task", "backlog", "deadline"],
    wordForms: [
      {
        form: "estimate",
        partOfSpeech: "noun",
        en: "An approximate calculation of how long a task will take",
        es: "Un calculo aproximado de cuanto tiempo tomara una tarea",
        example: "My estimate for this ticket is three days.",
      },
      {
        form: "estimate",
        partOfSpeech: "verb (infinitive)",
        en: "To calculate approximately how long something will take",
        es: "Calcular aproximadamente cuanto tiempo tomara algo",
        example: "Estimate the task before adding it to the sprint.",
      },
      {
        form: "estimated",
        partOfSpeech: "past tense",
        en: "Already given an approximate time or size",
        es: "Ya dado un tiempo o tamano aproximado",
        example: "This task was estimated at two story points.",
      },
      {
        form: "estimating",
        partOfSpeech: "gerund",
        en: "The act of calculating an approximate time or size for work",
        es: "El acto de calcular un tiempo o tamano aproximado para el trabajo",
        example: "Estimating accurately improves sprint planning.",
      },
    ],
    en: {
      word: "estimate",
      definition:
        "An approximate calculation of how much time or effort a task will require. Estimates are used in sprint planning to decide how much work can fit into a sprint. They are predictions, not commitments.",
      example: "Give a rough estimate so the team can decide whether to include this in the current sprint.",
    },
    es: {
      word: "estimate",
      definition:
        "Un calculo aproximado de cuanto tiempo o esfuerzo requerira una tarea. Los estimates se usan en la planificacion del sprint para decidir cuanto trabajo cabe en un sprint. Son predicciones, no compromisos.",
      example: "Give a rough estimate so the team can decide whether to include this in the current sprint.",
    },
  },
  {
    slug: "feature",
    category: "agile",
    related: ["story", "ticket", "backlog", "requirement", "sprint"],
    en: {
      word: "feature",
      definition:
        "A distinct piece of functionality that provides value to users. Features are typically broken down into stories and tasks for implementation. A feature is larger than a task but smaller than an epic.",
      example: "The search feature is scheduled for the next sprint.",
    },
    es: {
      word: "feature",
      definition:
        "Una pieza distinta de funcionalidad que proporciona valor a los usuarios. Las features tipicamente se desglosan en historias y tareas para su implementacion. Una feature es mas grande que una tarea pero mas pequena que una epica.",
      example: "The search feature is scheduled for the next sprint.",
    },
  },
  {
    slug: "issue",
    category: "agile",
    related: ["ticket", "bug", "task", "backlog", "sprint"],
    en: {
      word: "issue",
      definition:
        "A trackable unit of work in a project management tool (GitHub Issues, Jira, Linear). Issues can represent bugs, features, tasks, or questions. Each issue has a title, description, status, and assignee.",
      example: "Open an issue to track the bug so it does not get lost.",
    },
    es: {
      word: "issue",
      definition:
        "Una unidad de trabajo rastreable en una herramienta de gestion de proyectos (GitHub Issues, Jira, Linear). Los issues pueden representar bugs, features, tareas o preguntas. Cada issue tiene un titulo, descripcion, estado y asignado.",
      example: "Open an issue to track the bug so it does not get lost.",
    },
  },
  {
    slug: "milestone",
    category: "agile",
    related: ["deadline", "sprint", "feature", "release", "backlog"],
    en: {
      word: "milestone",
      definition:
        "A significant point or goal in a project timeline. Milestones mark the completion of a phase, a release, or a major feature. They help teams measure progress toward larger goals.",
      example: "The v1.0 release is the first milestone for this project.",
    },
    es: {
      word: "milestone",
      definition:
        "Un punto u objetivo significativo en el cronograma de un proyecto. Los milestones marcan la finalizacion de una fase, un lanzamiento o una funcionalidad importante. Ayudan a los equipos a medir el progreso hacia objetivos mayores.",
      example: "The v1.0 release is the first milestone for this project.",
    },
  },
  {
    slug: "requirement",
    category: "agile",
    related: ["feature", "story", "specification", "backlog", "stakeholder"],
    en: {
      word: "requirement",
      definition:
        "A description of what a system or feature must do. Requirements are gathered from stakeholders and written into specifications, user stories, or acceptance criteria.",
      example: "The requirement is that users must be able to log in with Google OAuth.",
    },
    es: {
      word: "requirement",
      definition:
        "Una descripcion de lo que un sistema o funcionalidad debe hacer. Los requisitos se recopilan de los stakeholders y se escriben en especificaciones, historias de usuario o criterios de aceptacion.",
      example: "The requirement is that users must be able to log in with Google OAuth.",
    },
  },
  {
    slug: "sprint",
    category: "agile",
    related: ["backlog", "standup", "story-points", "ticket", "milestone"],
    en: {
      word: "sprint",
      definition:
        "A fixed time period (usually 1-4 weeks) during which a Scrum team works on a defined set of items from the backlog. At the end of each sprint, the team reviews what was completed and plans the next sprint.",
      example: "We will add this feature to the next sprint since we cannot finish it this week.",
    },
    es: {
      word: "sprint",
      definition:
        "Un periodo de tiempo fijo (generalmente 1-4 semanas) durante el cual un equipo Scrum trabaja en un conjunto definido de elementos del backlog. Al final de cada sprint, el equipo revisa lo que se completo y planifica el siguiente sprint.",
      example: "We will add this feature to the next sprint since we cannot finish it this week.",
    },
  },
  {
    slug: "standup",
    category: "agile",
    related: ["sprint", "blocker", "task", "team", "agile"],
    en: {
      word: "standup",
      definition:
        "A short daily meeting (usually 15 minutes) where each team member shares what they did yesterday, what they plan to do today, and any blockers they have. Standups keep teams aligned without long meetings.",
      example: "Mention the blocker in the standup so the team can help you unblock it.",
    },
    es: {
      word: "standup",
      definition:
        "Una reunion diaria corta (generalmente 15 minutos) donde cada miembro del equipo comparte lo que hizo ayer, lo que planea hacer hoy y cualquier blocker que tenga. Los standups mantienen a los equipos alineados sin reuniones largas.",
      example: "Mention the blocker in the standup so the team can help you unblock it.",
    },
  },
  {
    slug: "stakeholder",
    category: "agile",
    related: ["requirement", "feature", "milestone", "deadline", "feedback"],
    en: {
      word: "stakeholder",
      definition:
        "Anyone with an interest in or influence over a project: product managers, clients, executives, and end users. Stakeholders provide requirements, give feedback, and approve deliverables.",
      example: "Get stakeholder sign-off on the design before starting development.",
    },
    es: {
      word: "stakeholder",
      definition:
        "Cualquier persona con interes o influencia en un proyecto: product managers, clientes, directivos y usuarios finales. Los stakeholders proporcionan requisitos, dan retroalimentacion y aprueban entregables.",
      example: "Get stakeholder sign-off on the design before starting development.",
    },
  },
  {
    slug: "story",
    category: "agile",
    related: ["backlog", "sprint", "story-points", "feature", "task"],
    en: {
      word: "story",
      definition:
        "Short for user story. A brief description of a feature from the perspective of the user. The typical format is: 'As a [user], I want [feature] so that [benefit]'. Stories define what to build without prescribing how.",
      example: "Write a story for each user-facing feature so the team knows the acceptance criteria.",
    },
    es: {
      word: "story",
      definition:
        "Abreviacion de 'user story' (historia de usuario). Una descripcion breve de una funcionalidad desde la perspectiva del usuario. El formato tipico es: 'Como [usuario], quiero [funcionalidad] para que [beneficio]'. Las historias definen que construir sin prescribir como.",
      example: "Write a story for each user-facing feature so the team knows the acceptance criteria.",
    },
  },
  {
    slug: "story-points",
    category: "agile",
    related: ["estimate", "sprint", "story", "backlog", "task"],
    en: {
      word: "story points",
      definition:
        "A unit for estimating the relative effort or complexity of a story or task. Story points are relative: a task worth 3 points is roughly three times the effort of a 1-point task. They are not hours.",
      example: "This story is worth 5 story points because it requires changes across three services.",
    },
    es: {
      word: "story points",
      definition:
        "Una unidad para estimar el esfuerzo o complejidad relativos de una historia o tarea. Los story points son relativos: una tarea de 3 puntos requiere aproximadamente el triple del esfuerzo de una tarea de 1 punto. No son horas.",
      example: "This story is worth 5 story points because it requires changes across three services.",
    },
  },
  {
    slug: "task",
    category: "agile",
    related: ["story", "ticket", "sprint", "backlog", "estimate"],
    en: {
      word: "task",
      definition:
        "A concrete unit of work, smaller than a story, that a developer can complete in hours or a day. Stories are broken into tasks during sprint planning. A task has a clear definition of done.",
      example: "Create a task for writing the unit tests for the new endpoint.",
    },
    es: {
      word: "task",
      definition:
        "Una unidad concreta de trabajo, mas pequena que una historia, que un desarrollador puede completar en horas o un dia. Las historias se desglosan en tareas durante la planificacion del sprint. Una tarea tiene una definicion clara de completado.",
      example: "Create a task for writing the unit tests for the new endpoint.",
    },
  },
  {
    slug: "ticket",
    category: "agile",
    related: ["issue", "task", "story", "backlog", "sprint"],
    en: {
      word: "ticket",
      definition:
        "A generic term for a trackable work item in a project management tool. Tickets can be bugs, tasks, stories, or features. The term comes from physical support tickets and is used interchangeably with 'issue' in many teams.",
      example: "Link the pull request to the ticket so the team can trace the change.",
    },
    es: {
      word: "ticket",
      definition:
        "Un termino generico para un elemento de trabajo rastreable en una herramienta de gestion de proyectos. Los tickets pueden ser bugs, tareas, historias o features. El termino proviene de los tickets de soporte fisicos y se usa indistintamente con 'issue' en muchos equipos.",
      example: "Link the pull request to the ticket so the team can trace the change.",
    },
  },

  // ── code-review ───────────────────────────────────────────────────────────
  {
    slug: "approve",
    category: "code-review",
    related: ["review", "reviewer", "feedback", "comment", "merge"],
    wordForms: [
      {
        form: "approve",
        partOfSpeech: "verb (infinitive)",
        en: "To mark a pull request as ready to merge after reviewing it",
        es: "Marcar un pull request como listo para fusionar despues de revisarlo",
        example: "Approve the pull request once you are satisfied with the changes.",
      },
      {
        form: "approved",
        partOfSpeech: "past tense",
        en: "Already marked as ready to merge",
        es: "Ya marcado como listo para fusionar",
        example: "The pull request was approved by two reviewers.",
      },
      {
        form: "approving",
        partOfSpeech: "gerund",
        en: "The act of marking a pull request as ready to merge",
        es: "El acto de marcar un pull request como listo para fusionar",
        example: "Approving without reading the diff carefully is not a good practice.",
      },
    ],
    en: {
      word: "approve",
      definition:
        "To mark a pull request as reviewed and ready to merge. An approval signals that the reviewer has read the code, understands the changes, and believes they are correct and safe to merge.",
      example: "Approve the pull request when you are confident the code is correct.",
    },
    es: {
      word: "approve",
      definition:
        "Marcar un pull request como revisado y listo para fusionar. Una aprobacion indica que el revisor ha leido el codigo, entiende los cambios y cree que son correctos y seguros para fusionar.",
      example: "Approve the pull request when you are confident the code is correct.",
    },
  },
  {
    slug: "comment",
    category: "code-review",
    related: ["review", "feedback", "nit", "suggestion", "approve"],
    en: {
      word: "comment",
      definition:
        "A note left on a pull request or specific line of code during code review. Comments can ask questions, point out issues, or suggest improvements. They are how reviewers communicate with the author.",
      example: "Leave a comment explaining why this approach could cause a race condition.",
    },
    es: {
      word: "comment",
      definition:
        "Una nota dejada en un pull request o linea especifica de codigo durante la revision de codigo. Los comentarios pueden hacer preguntas, senalar problemas o sugerir mejoras. Son la forma en que los revisores se comunican con el autor.",
      example: "Leave a comment explaining why this approach could cause a race condition.",
    },
  },
  {
    slug: "feedback",
    category: "code-review",
    related: ["comment", "review", "suggestion", "nit", "approve"],
    en: {
      word: "feedback",
      definition:
        "Information given to the author of a pull request about what is good, what needs to change, and why. Good feedback is specific, constructive, and focused on the code rather than the person.",
      example: "The feedback was helpful: the reviewer explained why the current approach is fragile.",
    },
    es: {
      word: "feedback",
      definition:
        "Informacion dada al autor de un pull request sobre lo que esta bien, lo que necesita cambiar y por que. El buen feedback es especifico, constructivo y centrado en el codigo, no en la persona.",
      example: "The feedback was helpful: the reviewer explained why the current approach is fragile.",
    },
  },
  {
    slug: "nit",
    category: "code-review",
    related: ["comment", "suggestion", "feedback", "review", "reviewer"],
    en: {
      word: "nit",
      definition:
        "Short for 'nitpick'. A minor code review comment about style or small improvements that are not blocking. Prefixing a comment with 'nit:' signals that the author can take it or leave it.",
      example: "Nit: rename this variable to something more descriptive.",
    },
    es: {
      word: "nit",
      definition:
        "Abreviacion de 'nitpick' (ser muy minucioso). Un comentario menor de revision de codigo sobre estilo o pequenas mejoras que no son bloqueantes. Poner 'nit:' antes de un comentario indica que el autor puede tomarlo o dejarlo.",
      example: "Nit: rename this variable to something more descriptive.",
    },
  },
  {
    slug: "request-changes",
    category: "code-review",
    related: ["review", "approve", "comment", "feedback", "reviewer"],
    en: {
      word: "request changes",
      definition:
        "A code review action that blocks a pull request from being merged until the author addresses the reviewer's comments. Requesting changes means the reviewer found issues that must be fixed before the code can be accepted.",
      example: "I will request changes because the function is missing error handling.",
    },
    es: {
      word: "request changes",
      definition:
        "Una accion de revision de codigo que bloquea la fusion de un pull request hasta que el autor responda a los comentarios del revisor. Solicitar cambios significa que el revisor encontro problemas que deben corregirse antes de que el codigo pueda aceptarse.",
      example: "I will request changes because the function is missing error handling.",
    },
  },
  {
    slug: "reviewer",
    category: "code-review",
    related: ["review", "approve", "comment", "feedback", "request-changes"],
    en: {
      word: "reviewer",
      definition:
        "A developer who reads and evaluates a pull request. Reviewers check for bugs, performance issues, security vulnerabilities, and code quality. Being a good reviewer is as important as writing good code.",
      example: "Assign a reviewer who is familiar with the authentication module.",
    },
    es: {
      word: "reviewer",
      definition:
        "Un desarrollador que lee y evalua un pull request. Los revisores verifican bugs, problemas de rendimiento, vulnerabilidades de seguridad y calidad del codigo. Ser un buen revisor es tan importante como escribir buen codigo.",
      example: "Assign a reviewer who is familiar with the authentication module.",
    },
  },
  {
    slug: "review",
    category: "code-review",
    related: ["approve", "comment", "feedback", "reviewer", "diff"],
    wordForms: [
      {
        form: "review",
        partOfSpeech: "noun",
        en: "The process of reading and evaluating a pull request",
        es: "El proceso de leer y evaluar un pull request",
        example: "The code review caught a security issue before it went to production.",
      },
      {
        form: "review",
        partOfSpeech: "verb (infinitive)",
        en: "To read and evaluate a pull request",
        es: "Leer y evaluar un pull request",
        example: "Can you review my pull request before I merge it?",
      },
      {
        form: "reviewed",
        partOfSpeech: "past tense",
        en: "Already read and evaluated",
        es: "Ya leido y evaluado",
        example: "This pull request has been reviewed and approved.",
      },
      {
        form: "reviewing",
        partOfSpeech: "gerund",
        en: "In the process of reading and evaluating a pull request",
        es: "En proceso de leer y evaluar un pull request",
        example: "I am reviewing the changes now and will leave comments shortly.",
      },
    ],
    en: {
      word: "review",
      definition:
        "The process of reading, analyzing, and giving feedback on a pull request. Code review improves code quality, spreads knowledge across the team, and catches bugs before they reach production.",
      example: "Always request a review before merging to the main branch.",
    },
    es: {
      word: "review",
      definition:
        "El proceso de leer, analizar y dar retroalimentacion sobre un pull request. La revision de codigo mejora la calidad del codigo, distribuye el conocimiento en el equipo y detecta bugs antes de que lleguen a produccion.",
      example: "Always request a review before merging to the main branch.",
    },
  },
  {
    slug: "suggestion",
    category: "code-review",
    related: ["comment", "feedback", "nit", "review", "reviewer"],
    en: {
      word: "suggestion",
      definition:
        "A code review comment that proposes a specific change the author can apply. On GitHub, suggestions can be applied directly with a single click. Suggestions are collaborative, not prescriptive.",
      example: "I left a suggestion to use map() instead of the manual for loop.",
    },
    es: {
      word: "suggestion",
      definition:
        "Un comentario de revision de codigo que propone un cambio especifico que el autor puede aplicar. En GitHub, las sugerencias se pueden aplicar directamente con un solo clic. Las sugerencias son colaborativas, no prescriptivas.",
      example: "I left a suggestion to use map() instead of the manual for loop.",
    },
  },

  // ── docs ──────────────────────────────────────────────────────────────────
  {
    slug: "changelog",
    category: "docs",
    related: ["release", "commit-message", "tag", "readme", "specification"],
    en: {
      word: "changelog",
      definition:
        "A file that records notable changes for each version of a project. A good changelog lists new features, bug fixes, breaking changes, and deprecations so users know what changed between versions.",
      example: "Update the changelog before cutting the release so users know what changed.",
    },
    es: {
      word: "changelog",
      definition:
        "Un archivo que registra los cambios notables de cada version de un proyecto. Un buen changelog lista nuevas funcionalidades, correcciones de bugs, cambios que rompen compatibilidad y deprecaciones para que los usuarios sepan que cambio entre versiones.",
      example: "Update the changelog before cutting the release so users know what changed.",
    },
  },
  {
    slug: "example",
    category: "docs",
    related: ["guide", "tutorial", "reference", "specification", "readme"],
    en: {
      word: "example",
      definition:
        "A concrete illustration of how to use code, an API, or a concept. Good examples are runnable, minimal, and focused on one thing. Examples are often the first thing developers look at in documentation.",
      example: "Add an example showing how to call the API with authentication headers.",
    },
    es: {
      word: "example",
      definition:
        "Una ilustracion concreta de como usar codigo, una API o un concepto. Los buenos ejemplos son ejecutables, minimos y enfocados en una sola cosa. Los ejemplos son a menudo lo primero que los desarrolladores buscan en la documentacion.",
      example: "Add an example showing how to call the API with authentication headers.",
    },
  },
  {
    slug: "guide",
    category: "docs",
    related: ["tutorial", "reference", "example", "readme", "specification"],
    en: {
      word: "guide",
      definition:
        "A document that explains how to accomplish a specific goal, targeted at a reader who needs step-by-step instructions. Guides are task-oriented, unlike references which are information-oriented.",
      example: "Write a guide for setting up the local development environment.",
    },
    es: {
      word: "guide",
      definition:
        "Un documento que explica como lograr un objetivo especifico, dirigido a un lector que necesita instrucciones paso a paso. Los guides son orientados a tareas, a diferencia de las referencias que son orientadas a la informacion.",
      example: "Write a guide for setting up the local development environment.",
    },
  },
  {
    slug: "readme",
    category: "docs",
    related: ["guide", "changelog", "reference", "specification", "example"],
    en: {
      word: "README",
      definition:
        "A file placed at the root of a repository that introduces the project. A good README explains what the project does, how to install and run it, and how to contribute. It is the first file developers read.",
      example: "Update the README with the new environment variables required for local setup.",
    },
    es: {
      word: "README",
      definition:
        "Un archivo ubicado en la raiz de un repositorio que presenta el proyecto. Un buen README explica que hace el proyecto, como instalarlo y ejecutarlo y como contribuir. Es el primer archivo que leen los desarrolladores.",
      example: "Update the README with the new environment variables required for local setup.",
    },
  },
  {
    slug: "reference",
    category: "docs",
    related: ["guide", "tutorial", "api", "specification", "readme"],
    en: {
      word: "reference",
      definition:
        "Documentation that lists all available functions, methods, parameters, and return values of a library or API. Reference docs are meant for lookup, not for learning. Developers consult them when they know what they need.",
      example: "Check the API reference to find the exact parameter names for the search endpoint.",
    },
    es: {
      word: "reference",
      definition:
        "Documentacion que lista todas las funciones, metodos, parametros y valores de retorno disponibles de una libreria o API. Los docs de referencia son para consulta, no para aprendizaje. Los desarrolladores los consultan cuando saben lo que necesitan.",
      example: "Check the API reference to find the exact parameter names for the search endpoint.",
    },
  },
  {
    slug: "specification",
    category: "docs",
    related: ["requirement", "guide", "reference", "changelog", "schema"],
    en: {
      word: "specification",
      definition:
        "A detailed, formal description of how a system, feature, or protocol should behave. Specifications define inputs, outputs, constraints, and edge cases. API specifications (like OpenAPI) can generate documentation and client code automatically.",
      example: "Write a specification for the new feature before starting implementation.",
    },
    es: {
      word: "specification",
      definition:
        "Una descripcion detallada y formal de como debe comportarse un sistema, funcionalidad o protocolo. Las especificaciones definen entradas, salidas, restricciones y casos limite. Las especificaciones de API (como OpenAPI) pueden generar documentacion y codigo cliente automaticamente.",
      example: "Write a specification for the new feature before starting implementation.",
    },
  },
  {
    slug: "tutorial",
    category: "docs",
    related: ["guide", "example", "reference", "readme", "specification"],
    en: {
      word: "tutorial",
      definition:
        "A learning-oriented document that walks a beginner through building something concrete from scratch. Tutorials prioritize getting things working quickly over explaining every detail.",
      example: "Follow the tutorial to build a simple CRUD API with FastAPI from scratch.",
    },
    es: {
      word: "tutorial",
      definition:
        "Un documento orientado al aprendizaje que guia a un principiante en la construccion de algo concreto desde cero. Los tutoriales priorizan hacer que las cosas funcionen rapidamente sobre explicar cada detalle.",
      example: "Follow the tutorial to build a simple CRUD API with FastAPI from scratch.",
    },
  },

  // ── performance ───────────────────────────────────────────────────────────
  {
    slug: "bottleneck",
    category: "performance",
    related: ["optimization", "profiler", "throughput", "latency", "scaling"],
    en: {
      word: "bottleneck",
      definition:
        "The part of a system that limits overall performance. A bottleneck is the slowest component in a pipeline: making other parts faster will not help until the bottleneck is addressed.",
      example: "The profiler showed that the database query is the bottleneck; everything else is fast.",
    },
    es: {
      word: "bottleneck",
      definition:
        "La parte de un sistema que limita el rendimiento general. Un cuello de botella es el componente mas lento en un pipeline: hacer otras partes mas rapidas no ayudara hasta que se aborde el cuello de botella.",
      example: "The profiler showed that the database query is the bottleneck; everything else is fast.",
    },
  },
  {
    slug: "cpu",
    category: "performance",
    related: ["memory", "profiler", "bottleneck", "benchmark", "process"],
    en: {
      word: "CPU",
      definition:
        "Central Processing Unit. The main processor of a computer that executes program instructions. CPU-intensive tasks (like data processing or encryption) can slow down applications if not handled efficiently.",
      example: "The CPU usage spikes to 100% during the report generation, blocking other requests.",
    },
    es: {
      word: "CPU",
      definition:
        "Central Processing Unit (Unidad Central de Procesamiento). El procesador principal de una computadora que ejecuta instrucciones del programa. Las tareas intensivas en CPU (como el procesamiento de datos o el cifrado) pueden ralentizar las aplicaciones si no se gestionan eficientemente.",
      example: "The CPU usage spikes to 100% during the report generation, blocking other requests.",
    },
  },
  {
    slug: "memory",
    category: "performance",
    related: ["heap", "cpu", "profiler", "bottleneck", "process"],
    en: {
      word: "memory",
      definition:
        "RAM (Random Access Memory) used by a running program to store data. Memory leaks occur when a program allocates memory but never frees it, causing memory usage to grow until the process crashes.",
      example: "The memory usage grows steadily; there is probably a memory leak in the event listener setup.",
    },
    es: {
      word: "memory",
      definition:
        "RAM (Random Access Memory) usada por un programa en ejecucion para almacenar datos. Las fugas de memoria ocurren cuando un programa asigna memoria pero nunca la libera, haciendo que el uso de memoria crezca hasta que el proceso falla.",
      example: "The memory usage grows steadily; there is probably a memory leak in the event listener setup.",
    },
  },
  {
    slug: "optimization",
    category: "performance",
    related: ["bottleneck", "profiler", "benchmark", "throughput", "cache"],
    en: {
      word: "optimization",
      definition:
        "The process of making code, queries, or systems faster or more efficient. Always measure before optimizing: fix the actual bottleneck, not what you assume is slow.",
      example: "The optimization reduced the query time from 2 seconds to 50 milliseconds.",
    },
    es: {
      word: "optimization",
      definition:
        "El proceso de hacer que el codigo, las consultas o los sistemas sean mas rapidos o eficientes. Siempre mide antes de optimizar: corrige el cuello de botella real, no lo que asumes que es lento.",
      example: "The optimization reduced the query time from 2 seconds to 50 milliseconds.",
    },
  },
  {
    slug: "throughput",
    category: "performance",
    related: ["latency", "bandwidth", "scaling", "bottleneck", "benchmark"],
    en: {
      word: "throughput",
      definition:
        "The amount of work a system can process in a given time period. For a web server, throughput is measured in requests per second. High throughput means the system can handle many operations quickly.",
      example: "After the optimization, throughput increased from 100 to 800 requests per second.",
    },
    es: {
      word: "throughput",
      definition:
        "La cantidad de trabajo que un sistema puede procesar en un periodo de tiempo determinado. Para un servidor web, el throughput se mide en solicitudes por segundo. Un throughput alto significa que el sistema puede manejar muchas operaciones rapidamente.",
      example: "After the optimization, throughput increased from 100 to 800 requests per second.",
    },
  },
  {
    slug: "benchmark",
    category: "performance",
    related: ["optimization", "profiler", "throughput", "latency", "bottleneck"],
    en: {
      word: "benchmark",
      definition:
        "A test that measures the performance of code, a system, or a hardware configuration under specific conditions. Benchmarks provide a baseline so you can compare performance before and after an optimization.",
      example: "Run the benchmark before and after the change to confirm the improvement is real.",
    },
    es: {
      word: "benchmark",
      definition:
        "Un test que mide el rendimiento de codigo, un sistema o una configuracion de hardware bajo condiciones especificas. Los benchmarks proporcionan una linea base para comparar el rendimiento antes y despues de una optimizacion.",
      example: "Run the benchmark before and after the change to confirm the improvement is real.",
    },
  },

  // ── soft-skills ───────────────────────────────────────────────────────────
  {
    slug: "clarify",
    category: "soft-skills",
    related: ["explain", "verify", "suggest", "workaround", "feedback"],
    wordForms: [
      {
        form: "clarify",
        partOfSpeech: "verb (infinitive)",
        en: "To make something easier to understand by explaining it more clearly",
        es: "Hacer algo mas facil de entender explicandolo con mas claridad",
        example: "Can you clarify what you mean by 'the feature should be faster'?",
      },
      {
        form: "clarified",
        partOfSpeech: "past tense",
        en: "Already made clearer or easier to understand",
        es: "Ya aclarado o hecho mas facil de entender",
        example: "She clarified the requirements in the follow-up email.",
      },
      {
        form: "clarifying",
        partOfSpeech: "gerund",
        en: "In the process of making something clearer",
        es: "En proceso de aclarar algo",
        example: "Clarifying ambiguous requirements early saves time later.",
      },
    ],
    en: {
      word: "clarify",
      definition:
        "To make something clearer or easier to understand by explaining it more precisely. In a technical context, clarifying requirements before coding prevents misunderstandings and rework.",
      example: "Clarify the acceptance criteria before starting the implementation.",
    },
    es: {
      word: "clarify",
      definition:
        "Hacer algo mas claro o facil de entender explicandolo con mas precision. En un contexto tecnico, aclarar los requisitos antes de codificar previene malentendidos y retrabajos.",
      example: "Clarify the acceptance criteria before starting the implementation.",
    },
  },
  {
    slug: "explain",
    category: "soft-skills",
    related: ["clarify", "suggest", "report", "feedback", "guide"],
    wordForms: [
      {
        form: "explain",
        partOfSpeech: "verb (infinitive)",
        en: "To describe something clearly so that another person can understand it",
        es: "Describir algo con claridad para que otra persona pueda entenderlo",
        example: "Explain the architecture to the new team member.",
      },
      {
        form: "explained",
        partOfSpeech: "past tense",
        en: "Already described clearly",
        es: "Ya descrito con claridad",
        example: "I explained the issue in the pull request description.",
      },
      {
        form: "explaining",
        partOfSpeech: "gerund",
        en: "In the process of describing something clearly",
        es: "En proceso de describir algo con claridad",
        example: "Explaining your reasoning in code reviews helps junior developers learn.",
      },
    ],
    en: {
      word: "explain",
      definition:
        "To describe something clearly so that another person can understand it. Developers explain their decisions in code comments, pull request descriptions, and design documents.",
      example: "Explain why you chose this approach in the pull request description.",
    },
    es: {
      word: "explain",
      definition:
        "Describir algo con claridad para que otra persona pueda entenderlo. Los desarrolladores explican sus decisiones en comentarios de codigo, descripciones de pull request y documentos de diseno.",
      example: "Explain why you chose this approach in the pull request description.",
    },
  },
  {
    slug: "investigate",
    category: "soft-skills",
    related: ["debug", "reproduce", "root-cause", "report", "verify"],
    wordForms: [
      {
        form: "investigate",
        partOfSpeech: "verb (infinitive)",
        en: "To examine a problem carefully to find its cause",
        es: "Examinar un problema cuidadosamente para encontrar su causa",
        example: "I will investigate why the tests are failing on the CI server.",
      },
      {
        form: "investigated",
        partOfSpeech: "past tense",
        en: "Already examined carefully to find the cause",
        es: "Ya examinado cuidadosamente para encontrar la causa",
        example: "I investigated the outage and found it was caused by a memory leak.",
      },
      {
        form: "investigating",
        partOfSpeech: "gerund",
        en: "In the process of examining a problem to find its cause",
        es: "En proceso de examinar un problema para encontrar su causa",
        example: "I am still investigating the intermittent failures.",
      },
    ],
    en: {
      word: "investigate",
      definition:
        "To examine a problem carefully and systematically to find its cause. Investigation involves reproducing the issue, gathering evidence from logs, and forming and testing hypotheses.",
      example: "Investigate the production error before pushing a fix so you understand what actually went wrong.",
    },
    es: {
      word: "investigate",
      definition:
        "Examinar un problema cuidadosa y sistematicamente para encontrar su causa. La investigacion implica reproducir el problema, recopilar evidencia de los logs y formar y probar hipotesis.",
      example: "Investigate the production error before pushing a fix so you understand what actually went wrong.",
    },
  },
  {
    slug: "prioritize",
    category: "soft-skills",
    related: ["backlog", "deadline", "estimate", "stakeholder", "task"],
    wordForms: [
      {
        form: "prioritize",
        partOfSpeech: "verb (infinitive)",
        en: "To rank tasks or issues by importance so the most critical are done first",
        es: "Ordenar tareas o problemas por importancia para que los mas criticos se hagan primero",
        example: "Prioritize the security bug over the new feature.",
      },
      {
        form: "prioritized",
        partOfSpeech: "past tense",
        en: "Already ranked by importance",
        es: "Ya ordenado por importancia",
        example: "The backlog was prioritized in the planning meeting.",
      },
      {
        form: "prioritizing",
        partOfSpeech: "gerund",
        en: "The act of ranking tasks by importance",
        es: "El acto de ordenar tareas por importancia",
        example: "Prioritizing is one of the most important skills in software development.",
      },
    ],
    en: {
      word: "prioritize",
      definition:
        "To rank tasks, bugs, or features by importance and urgency so the team works on the right things first. Good prioritization ensures that critical work is completed before the deadline.",
      example: "Prioritize fixing the data loss bug over adding new features this sprint.",
    },
    es: {
      word: "prioritize",
      definition:
        "Ordenar tareas, bugs o funcionalidades por importancia y urgencia para que el equipo trabaje primero en las cosas correctas. Una buena priorizacion asegura que el trabajo critico se complete antes del deadline.",
      example: "Prioritize fixing the data loss bug over adding new features this sprint.",
    },
  },
  {
    slug: "report",
    category: "soft-skills",
    related: ["bug", "issue", "investigate", "standup", "feedback"],
    wordForms: [
      {
        form: "report",
        partOfSpeech: "noun",
        en: "A document or message that describes a situation, problem, or findings",
        es: "Un documento o mensaje que describe una situacion, problema o hallazgos",
        example: "Write a report summarizing the root cause and the fix.",
      },
      {
        form: "report",
        partOfSpeech: "verb (infinitive)",
        en: "To communicate a finding, problem, or status to someone",
        es: "Comunicar un hallazgo, problema o estado a alguien",
        example: "Report the bug immediately if you find it in production.",
      },
      {
        form: "reported",
        partOfSpeech: "past tense",
        en: "Already communicated to the relevant person or system",
        es: "Ya comunicado a la persona o sistema relevante",
        example: "The bug was reported by a user and assigned to me.",
      },
      {
        form: "reporting",
        partOfSpeech: "gerund",
        en: "The act of communicating findings or status",
        es: "El acto de comunicar hallazgos o estado",
        example: "Reporting progress regularly keeps the team aligned.",
      },
    ],
    en: {
      word: "report",
      definition:
        "To communicate a finding, bug, status update, or problem to the relevant person or system. Reporting a bug clearly (with steps to reproduce, expected behavior, and actual behavior) makes it much easier to fix.",
      example: "Report the issue with a clear description and steps to reproduce.",
    },
    es: {
      word: "report",
      definition:
        "Comunicar un hallazgo, bug, actualizacion de estado o problema a la persona o sistema relevante. Reportar un bug claramente (con pasos para reproducirlo, comportamiento esperado y comportamiento real) lo hace mucho mas facil de corregir.",
      example: "Report the issue with a clear description and steps to reproduce.",
    },
  },
  {
    slug: "suggest",
    category: "soft-skills",
    related: ["feedback", "comment", "explain", "clarify", "workaround"],
    wordForms: [
      {
        form: "suggest",
        partOfSpeech: "verb (infinitive)",
        en: "To propose an idea or solution without insisting on it",
        es: "Proponer una idea o solucion sin insistir en ella",
        example: "I would suggest using a cache here to avoid hitting the database on every request.",
      },
      {
        form: "suggested",
        partOfSpeech: "past tense",
        en: "Already proposed an idea or solution",
        es: "Ya propuesto una idea o solucion",
        example: "She suggested a simpler approach that saved us two days of work.",
      },
      {
        form: "suggesting",
        partOfSpeech: "gerund",
        en: "In the process of proposing an idea or solution",
        es: "En proceso de proponer una idea o solucion",
        example: "I am suggesting this approach, but there may be a better way.",
      },
    ],
    en: {
      word: "suggest",
      definition:
        "To propose an idea, approach, or solution in a collaborative way. Suggesting is softer than prescribing: it invites discussion rather than demanding a specific action.",
      example: "I would suggest adding a retry mechanism to handle transient network errors.",
    },
    es: {
      word: "suggest",
      definition:
        "Proponer una idea, enfoque o solucion de forma colaborativa. Sugerir es mas suave que prescribir: invita a la discusion en lugar de exigir una accion especifica.",
      example: "I would suggest adding a retry mechanism to handle transient network errors.",
    },
  },
  {
    slug: "update",
    category: "soft-skills",
    related: ["report", "standup", "blocker", "feedback", "ticket"],
    wordForms: [
      {
        form: "update",
        partOfSpeech: "noun",
        en: "A communication about current progress or status",
        es: "Una comunicacion sobre el progreso o estado actual",
        example: "Give the team an update on where the investigation stands.",
      },
      {
        form: "update",
        partOfSpeech: "verb (infinitive)",
        en: "To inform someone about the current status or progress",
        es: "Informar a alguien sobre el estado o progreso actual",
        example: "Update the ticket when you find out the root cause.",
      },
      {
        form: "updated",
        partOfSpeech: "past tense",
        en: "Already informed about the latest status",
        es: "Ya informado sobre el estado mas reciente",
        example: "I updated the issue with my findings.",
      },
      {
        form: "updating",
        partOfSpeech: "gerund",
        en: "In the process of informing someone about the current status",
        es: "En proceso de informar a alguien sobre el estado actual",
        example: "Updating the ticket regularly keeps stakeholders informed.",
      },
    ],
    en: {
      word: "update",
      definition:
        "To inform someone or something about the current status, new findings, or progress. In software, updates can refer to communicating progress on a task or to applying new code or data to a system.",
      example: "Update the ticket with your progress so the team knows where you are.",
    },
    es: {
      word: "update",
      definition:
        "Informar a alguien o algo sobre el estado actual, nuevos hallazgos o progreso. En software, las actualizaciones pueden referirse a comunicar el progreso en una tarea o a aplicar nuevo codigo o datos a un sistema.",
      example: "Update the ticket with your progress so the team knows where you are.",
    },
  },
  {
    slug: "verify",
    category: "soft-skills",
    related: ["validate", "test-case", "assertion", "reproduce", "fix"],
    wordForms: [
      {
        form: "verify",
        partOfSpeech: "verb (infinitive)",
        en: "To confirm that something is correct or works as expected",
        es: "Confirmar que algo es correcto o funciona como se espera",
        example: "Verify that the fix works in the staging environment before deploying to production.",
      },
      {
        form: "verified",
        partOfSpeech: "past tense",
        en: "Already confirmed to be correct or working",
        es: "Ya confirmado como correcto o funcionando",
        example: "The fix was verified by QA before the release.",
      },
      {
        form: "verifying",
        partOfSpeech: "gerund",
        en: "In the process of confirming correctness",
        es: "En proceso de confirmar la correccion",
        example: "Verifying a fix in staging before production prevents regressions.",
      },
    ],
    en: {
      word: "verify",
      definition:
        "To confirm that something is correct, complete, or works as expected. In software development, verifying means testing a fix or feature to make sure it behaves as intended before shipping.",
      example: "Verify the fix in staging before merging to make sure it resolves the issue.",
    },
    es: {
      word: "verify",
      definition:
        "Confirmar que algo es correcto, completo o funciona como se espera. En el desarrollo de software, verificar significa probar una correccion o funcionalidad para asegurarse de que se comporta como se pretende antes de lanzarla.",
      example: "Verify the fix in staging before merging to make sure it resolves the issue.",
    },
  },
  {
    slug: "workaround",
    category: "soft-skills",
    related: ["bug", "fix", "root-cause", "hotfix", "issue"],
    en: {
      word: "workaround",
      definition:
        "A temporary solution that bypasses a bug or limitation without fixing the underlying problem. Workarounds let users or teams keep working while the real fix is being developed.",
      example: "As a workaround, users can clear their browser cache to avoid the login issue.",
    },
    es: {
      word: "workaround",
      definition:
        "Una solucion temporal que evita un bug o limitacion sin corregir el problema subyacente. Los workarounds permiten a los usuarios o equipos seguir trabajando mientras se desarrolla la solucion real.",
      example: "As a workaround, users can clear their browser cache to avoid the login issue.",
    },
  },

  // ── general ──────────────────────────────────────────────────────────────
  {
    slug: "boilerplate",
    category: "general",
    related: ["legacy", "refactor", "framework", "module", "template"],
    en: {
      word: "boilerplate",
      definition:
        "Repetitive, standardized code that must be written with little or no variation to set up a structure or meet requirements. Frameworks and code generators exist specifically to reduce boilerplate.",
      example: "The new framework reduces the boilerplate for setting up authentication from 200 lines to 10.",
    },
    es: {
      word: "boilerplate",
      definition:
        "Codigo repetitivo y estandarizado que debe escribirse con poca o ninguna variacion para configurar una estructura o cumplir requisitos. Los frameworks y generadores de codigo existen especificamente para reducir el boilerplate.",
      example:
        "The new framework reduces the boilerplate for setting up authentication from 200 lines to 10.",
    },
  },
  {
    slug: "legacy",
    category: "general",
    related: ["refactor", "dependency", "boilerplate", "database", "bug"],
    en: {
      word: "legacy",
      definition:
        "Code, systems, or technologies that are outdated but still in use because replacing them is risky or expensive. Legacy code is often hard to change because it lacks tests and documentation.",
      example: "We cannot refactor that module; it is legacy code that three other services depend on.",
    },
    es: {
      word: "legacy",
      definition:
        "Codigo, sistemas o tecnologias que estan desactualizados pero siguen en uso porque reemplazarlos es arriesgado o costoso. El codigo legacy es a menudo dificil de cambiar porque carece de tests y documentacion.",
      example: "We cannot refactor that module; it is legacy code that three other services depend on.",
    },
  },
  {
    slug: "refactor",
    category: "general",
    related: ["legacy", "boilerplate", "function", "module", "class"],
    wordForms: [
      {
        form: "refactor",
        partOfSpeech: "verb (infinitive)",
        en: "To restructure existing code without changing its external behavior",
        es: "Reestructurar codigo existente sin cambiar su comportamiento externo",
        example: "Refactor the payment module before adding the new currency support.",
      },
      {
        form: "refactored",
        partOfSpeech: "past tense",
        en: "Already restructured without changing behavior",
        es: "Ya reestructurado sin cambiar el comportamiento",
        example: "The authentication service was refactored last sprint.",
      },
      {
        form: "refactoring",
        partOfSpeech: "gerund",
        en: "The process of restructuring code for better quality",
        es: "El proceso de reestructurar codigo para mejor calidad",
        example: "Refactoring before adding features makes the new code easier to write.",
      },
    ],
    en: {
      word: "refactor",
      definition:
        "To restructure existing code to improve its internal structure without changing its external behavior. Refactoring makes code easier to read, test, and maintain.",
      example: "Refactor the code before adding new features so you are not building on top of messy code.",
    },
    es: {
      word: "refactor",
      definition:
        "Reestructurar codigo existente para mejorar su estructura interna sin cambiar su comportamiento externo. El refactoring hace que el codigo sea mas facil de leer, probar y mantener.",
      example:
        "Refactor the code before adding new features so you are not building on top of messy code.",
    },
  },
  {
    slug: "fullstack",
    category: "general",
    related: ["api", "server", "client", "framework", "database"],
    en: {
      word: "full-stack",
      definition:
        "Referring to a developer or an application that covers both the frontend (what the user sees) and the backend (server, database, and logic). A full-stack developer works across all layers of the application.",
      example: "We need a full-stack developer who can build the API and the React UI.",
    },
    es: {
      word: "full-stack",
      definition:
        "Se refiere a un desarrollador o aplicacion que abarca tanto el frontend (lo que ve el usuario) como el backend (servidor, base de datos y logica). Un desarrollador full-stack trabaja en todas las capas de la aplicacion.",
      example: "We need a full-stack developer who can build the API and the React UI.",
    },
  },
  {
    slug: "compiler",
    category: "general",
    related: ["interpreter", "runtime", "binary", "refactor", "variable"],
    wordForms: [
      {
        form: "compile",
        partOfSpeech: "verb (infinitive)",
        en: "To translate source code into machine code or bytecode",
        es: "Traducir codigo fuente a codigo maquina o bytecode",
        example: "Compile the TypeScript before deploying to production.",
      },
      {
        form: "compiled",
        partOfSpeech: "past tense / adjective",
        en: "Already translated into an executable format",
        es: "Ya traducido a un formato ejecutable",
        example: "The compiled binary runs much faster than the interpreted version.",
      },
      {
        form: "compiling",
        partOfSpeech: "gerund",
        en: "In the process of translating source code",
        es: "En proceso de traducir codigo fuente",
        example: "Compiling a large Rust project can take several minutes.",
      },
    ],
    en: {
      word: "compiler",
      definition:
        "A program that translates source code written in one language into another language, usually machine code or bytecode, before execution. Compiled languages include C, C++, Rust, and Go.",
      example: "The TypeScript compiler checks your types and outputs JavaScript that browsers can run.",
    },
    es: {
      word: "compiler",
      definition:
        "Un programa que traduce codigo fuente escrito en un lenguaje a otro lenguaje, generalmente codigo maquina o bytecode, antes de la ejecucion. Los lenguajes compilados incluyen C, C++, Rust y Go.",
      example:
        "The TypeScript compiler checks your types and outputs JavaScript that browsers can run.",
    },
  },
  {
    slug: "interpreter",
    category: "general",
    related: ["compiler", "runtime", "script", "variable", "function"],
    en: {
      word: "interpreter",
      definition:
        "A program that executes source code directly, line by line, without compiling it first. Python, Ruby, and JavaScript (in the browser) are interpreted languages. Interpreters are slower than compiled code but easier to run and test.",
      example: "The Python interpreter executes the script from top to bottom without a compilation step.",
    },
    es: {
      word: "interpreter",
      definition:
        "Un programa que ejecuta codigo fuente directamente, linea por linea, sin compilarlo primero. Python, Ruby y JavaScript (en el navegador) son lenguajes interpretados. Los interpretes son mas lentos que el codigo compilado pero mas faciles de ejecutar y probar.",
      example:
        "The Python interpreter executes the script from top to bottom without a compilation step.",
    },
  },

  // ── symbols ──────────────────────────────────────────────────────────────
  {
    slug: "ampersand",
    category: "symbols",
    related: ["pipe-symbol", "operator"],
    en: {
      word: "ampersand",
      definition: "The & character. In programming, it is used as a bitwise AND operator, a reference operator in C/C++, and to combine query parameters in URLs (e.g. ?foo=1&bar=2).",
      example: "Use & in the URL to separate query parameters: ?page=1&limit=20.",
    },
    es: {
      word: "ampersand",
      definition: "El caracter &. En programacion se usa como operador AND a nivel de bits, como operador de referencia en C/C++, y para combinar parametros en URLs (por ejemplo, ?foo=1&bar=2).",
      example: "Use & in the URL to separate query parameters: ?page=1&limit=20.",
    },
  },
  {
    slug: "apostrophe",
    category: "symbols",
    related: ["single-quote", "quotation-marks"],
    en: {
      word: "apostrophe",
      definition: "The ' character. In prose it marks possession (user's) or contractions (don't). In code, it is identical in shape to a single quote and is used to delimit string literals in many languages.",
      example: "The apostrophe in 'don't' replaces the missing letter o.",
    },
    es: {
      word: "apostrophe",
      definition: "El caracter '. En prosa marca posesion (user's) o contracciones (don't). En codigo tiene la misma forma que la comilla simple y se usa para delimitar cadenas de texto.",
      example: "The apostrophe in 'don't' replaces the missing letter o.",
    },
  },
  {
    slug: "asterisk",
    category: "symbols",
    related: ["operator", "wildcard"],
    en: {
      word: "asterisk",
      definition: "The * character. Developers say 'star' or 'asterisk'. Used as a multiplication operator, a wildcard in glob patterns, and a pointer dereference operator in C.",
      example: "The glob pattern **/*.ts matches all TypeScript files in any subdirectory.",
    },
    es: {
      word: "asterisk",
      definition: "El caracter *. Los developers lo llaman 'star' o 'asterisk'. Se usa como operador de multiplicacion, comodin en patrones glob y operador de desreferencia de punteros en C.",
      example: "The glob pattern **/*.ts matches all TypeScript files in any subdirectory.",
    },
  },
  {
    slug: "at-sign",
    category: "symbols",
    related: ["decorator"],
    en: {
      word: "at sign",
      definition: "The @ character. In programming it introduces decorators in Python and TypeScript, and is part of every email address. Developers say 'at' when reading it aloud.",
      example: "The @property decorator turns a method into a read-only attribute in Python.",
    },
    es: {
      word: "at sign",
      definition: "El caracter @. En programacion introduce decoradores en Python y TypeScript, y es parte de toda direccion de email. Los developers lo leen como 'at'.",
      example: "The @property decorator turns a method into a read-only attribute in Python.",
    },
  },
  {
    slug: "backslash",
    category: "symbols",
    related: ["forward-slash", "escape"],
    en: {
      word: "backslash",
      definition: "The \\ character. Used as an escape character in strings (e.g. \\n for newline, \\t for tab) and as a path separator on Windows. Not to be confused with the forward slash /.",
      example: "Use \\n to insert a newline inside a string literal.",
    },
    es: {
      word: "backslash",
      definition: "El caracter \\. Se usa como caracter de escape en cadenas (por ejemplo, \\n para nueva linea, \\t para tabulacion) y como separador de rutas en Windows. No confundir con la barra diagonal /.",
      example: "Use \\n to insert a newline inside a string literal.",
    },
  },
  {
    slug: "backtick",
    category: "symbols",
    related: ["string", "template-literal"],
    en: {
      word: "backtick",
      definition: "The ` character. In JavaScript and TypeScript, backticks delimit template literals, which allow embedded expressions with ${} and multi-line strings.",
      example: "const msg = `Hello, ${name}!`;",
    },
    es: {
      word: "backtick",
      definition: "El caracter `. En JavaScript y TypeScript, los backticks delimitan template literals, que permiten expresiones embebidas con ${} y cadenas de varias lineas.",
      example: "const msg = `Hello, ${name}!`;",
    },
  },
  {
    slug: "caret",
    category: "symbols",
    related: ["operator"],
    en: {
      word: "caret",
      definition: "The ^ character. Used as a bitwise XOR operator in most languages, and in regular expressions to anchor a match at the start of a string. In npm/package.json it also means 'compatible version'.",
      example: "In regex, ^admin matches strings that start with 'admin'.",
    },
    es: {
      word: "caret",
      definition: "El caracter ^. Se usa como operador XOR a nivel de bits en la mayoria de lenguajes, y en expresiones regulares para anclar una coincidencia al inicio de una cadena. En npm/package.json tambien significa 'version compatible'.",
      example: "In regex, ^admin matches strings that start with 'admin'.",
    },
  },
  {
    slug: "colon",
    category: "symbols",
    related: ["semicolon", "type-annotation"],
    en: {
      word: "colon",
      definition: "The : character. In Python and Ruby it ends block headers (if x:). In TypeScript it separates a variable name from its type annotation (name: string). In JSON and object literals it separates keys from values.",
      example: "const age: number = 30; // colon introduces the type annotation",
    },
    es: {
      word: "colon",
      definition: "El caracter :. En Python y Ruby cierra las cabeceras de bloque (if x:). En TypeScript separa el nombre de una variable de su anotacion de tipo (name: string). En JSON y objetos literales separa claves de valores.",
      example: "const age: number = 30; // colon introduces the type annotation",
    },
  },
  {
    slug: "comma",
    category: "symbols",
    related: ["semicolon", "parameter"],
    en: {
      word: "comma",
      definition: "The , character. In code, commas separate items in lists, arrays, function arguments, and object properties. Trailing commas (a comma after the last item) are allowed in modern JS/TS and reduce diff noise.",
      example: "const colors = ['red', 'green', 'blue'];",
    },
    es: {
      word: "comma",
      definition: "El caracter ,. En codigo, las comas separan elementos en listas, arrays, argumentos de funciones y propiedades de objetos. Las comas finales (despues del ultimo elemento) estan permitidas en JS/TS moderno y reducen el ruido en los diffs.",
      example: "const colors = ['red', 'green', 'blue'];",
    },
  },
  {
    slug: "curly-braces",
    category: "symbols",
    related: ["block", "object", "scope"],
    en: {
      word: "curly braces",
      definition: "The { } characters, also called curly brackets or braces. They delimit blocks of code in most C-style languages, define object literals, and wrap destructuring patterns.",
      example: "const { name, age } = user; // destructuring with curly braces",
    },
    es: {
      word: "curly braces",
      definition: "Los caracteres { }, tambien llamados llaves. Delimitan bloques de codigo en la mayoria de lenguajes de estilo C, definen objetos literales y envuelven patrones de desestructuracion.",
      example: "const { name, age } = user; // destructuring with curly braces",
    },
  },
  {
    slug: "dash",
    category: "symbols",
    related: ["hyphen", "minus-sign", "underscore"],
    en: {
      word: "dash",
      definition: "The - character when used in CSS property names, filenames, and URLs. Developers say 'dash' or 'hyphen' interchangeably in these contexts. For example, kebab-case uses dashes between words.",
      example: "The CSS property background-color uses a dash between the two words.",
    },
    es: {
      word: "dash",
      definition: "El caracter - cuando se usa en nombres de propiedades CSS, nombres de archivos y URLs. Los developers usan 'dash' o 'hyphen' de forma intercambiable en estos contextos. Por ejemplo, kebab-case usa guiones entre palabras.",
      example: "The CSS property background-color uses a dash between the two words.",
    },
  },
  {
    slug: "dollar-sign",
    category: "symbols",
    related: ["string", "backtick"],
    en: {
      word: "dollar sign",
      definition: "The $ character. In shell scripts it prefixes variable names ($HOME). In JavaScript template literals it introduces interpolated expressions (${value}). In jQuery it the conventional alias for the library.",
      example: "console.log(`Total: $${price}`); // first $ is literal, second starts interpolation",
    },
    es: {
      word: "dollar sign",
      definition: "El caracter $. En scripts de shell prefija nombres de variables ($HOME). En template literals de JavaScript introduce expresiones interpoladas (${value}). En jQuery es el alias convencional de la libreria.",
      example: "console.log(`Total: $${price}`); // first $ is literal, second starts interpolation",
    },
  },
  {
    slug: "dot",
    category: "symbols",
    related: ["property", "method", "period"],
    en: {
      word: "dot",
      definition: "The . character used in code to access properties and methods of an object. Developers say 'dot' when reading code aloud: 'user dot name' means user.name.",
      example: "console.log(user.name); // dot accesses the name property",
    },
    es: {
      word: "dot",
      definition: "El caracter . usado en codigo para acceder a propiedades y metodos de un objeto. Los developers dicen 'dot' al leer codigo en voz alta: 'user dot name' significa user.name.",
      example: "console.log(user.name); // dot accesses the name property",
    },
  },
  {
    slug: "double-quote",
    category: "symbols",
    related: ["single-quote", "quotation-marks", "string"],
    en: {
      word: "double quote",
      definition: "The \" character. Used to delimit string literals in many languages (Java, C, Python). In JSON, all strings must use double quotes. In HTML, attribute values conventionally use double quotes.",
      example: "const greeting = \"Hello, world!\";",
    },
    es: {
      word: "double quote",
      definition: "El caracter \". Se usa para delimitar cadenas de texto en muchos lenguajes (Java, C, Python). En JSON, todas las cadenas deben usar comillas dobles. En HTML, los valores de atributos usan comillas dobles por convencion.",
      example: "const greeting = \"Hello, world!\";",
    },
  },
  {
    slug: "ellipsis",
    category: "symbols",
    related: ["spread", "rest", "array"],
    en: {
      word: "ellipsis",
      definition: "The ... character sequence. In English prose it indicates omitted text. In JavaScript and TypeScript it is the spread operator (expands an array) and the rest operator (collects remaining arguments).",
      example: "const merged = [...arr1, ...arr2]; // spread operator merges two arrays",
    },
    es: {
      word: "ellipsis",
      definition: "La secuencia de caracteres .... En prosa inglesa indica texto omitido. En JavaScript y TypeScript es el operador spread (expande un array) y el operador rest (recoge argumentos restantes).",
      example: "const merged = [...arr1, ...arr2]; // spread operator merges two arrays",
    },
  },
  {
    slug: "equals-sign",
    category: "symbols",
    related: ["assignment", "operator"],
    en: {
      word: "equals sign",
      definition: "The = character. A single = is the assignment operator (assigns a value to a variable). Two equals == means loose equality in JavaScript. Three equals === means strict equality. Not to be confused with mathematical equality.",
      example: "let x = 5; // single equals assigns the value 5 to x",
    },
    es: {
      word: "equals sign",
      definition: "El caracter =. Un solo = es el operador de asignacion (asigna un valor a una variable). Dos iguales == significa igualdad laxa en JavaScript. Tres iguales === significa igualdad estricta. No confundir con la igualdad matematica.",
      example: "let x = 5; // single equals assigns the value 5 to x",
    },
  },
  {
    slug: "exclamation-mark",
    category: "symbols",
    related: ["operator", "boolean"],
    en: {
      word: "exclamation mark",
      definition: "The ! character, also called 'bang'. In most languages it is the logical NOT operator (!true is false). In TypeScript, a trailing ! is the non-null assertion operator.",
      example: "if (!isLoggedIn) { redirect('/login'); }",
    },
    es: {
      word: "exclamation mark",
      definition: "El caracter !, tambien llamado 'bang'. En la mayoria de lenguajes es el operador NOT logico (!true es false). En TypeScript, un ! al final es el operador de asercion non-null.",
      example: "if (!isLoggedIn) { redirect('/login'); }",
    },
  },
  {
    slug: "forward-slash",
    category: "symbols",
    related: ["backslash", "route", "operator"],
    en: {
      word: "forward slash",
      definition: "The / character. Used as the division operator in arithmetic, as a path separator in file systems and URLs, and to delimit regular expression literals in JavaScript.",
      example: "The route /api/users uses two forward slashes as path separators.",
    },
    es: {
      word: "forward slash",
      definition: "El caracter /. Se usa como operador de division en aritmetica, como separador de rutas en sistemas de archivos y URLs, y para delimitar expresiones regulares literales en JavaScript.",
      example: "The route /api/users uses two forward slashes as path separators.",
    },
  },
  {
    slug: "greater-than",
    category: "symbols",
    related: ["less-than", "operator", "generic"],
    en: {
      word: "greater than",
      definition: "The > character. Used as a comparison operator (5 > 3 is true), as the closing delimiter for generics (Array<string>), and in arrow functions (=>).",
      example: "function identity<T>(value: T): T { return value; } // > closes the generic",
    },
    es: {
      word: "greater than",
      definition: "El caracter >. Se usa como operador de comparacion (5 > 3 es true), como delimitador de cierre de genericos (Array<string>) y en funciones flecha (=>).",
      example: "function identity<T>(value: T): T { return value; } // > closes the generic",
    },
  },
  {
    slug: "hash-symbol",
    category: "symbols",
    related: ["comment"],
    en: {
      word: "hash",
      definition: "The # character, also called 'pound sign' or 'number sign'. In Python and shell scripts it starts a comment. In CSS it introduces color hex codes and ID selectors. In URLs it marks the fragment identifier.",
      example: "# This is a comment in Python and shell scripts",
    },
    es: {
      word: "hash",
      definition: "El caracter #, tambien llamado 'pound sign' o 'number sign'. En Python y scripts de shell inicia un comentario. En CSS introduce codigos de color hex y selectores de ID. En URLs marca el identificador de fragmento.",
      example: "# This is a comment in Python and shell scripts",
    },
  },
  {
    slug: "hyphen",
    category: "symbols",
    related: ["dash", "minus-sign", "underscore"],
    en: {
      word: "hyphen",
      definition: "The - character as used in compound words and naming conventions. Developers use hyphens in kebab-case (my-component), CSS class names, and package names. Identical in shape to a minus sign and a dash.",
      example: "In kebab-case, words are joined with hyphens: my-react-component.",
    },
    es: {
      word: "hyphen",
      definition: "El caracter - tal como se usa en palabras compuestas y convenciones de nomenclatura. Los developers usan guiones en kebab-case (my-component), nombres de clases CSS y nombres de paquetes. Es identico en forma al signo menos y al dash.",
      example: "In kebab-case, words are joined with hyphens: my-react-component.",
    },
  },
  {
    slug: "less-than",
    category: "symbols",
    related: ["greater-than", "operator", "generic"],
    en: {
      word: "less than",
      definition: "The < character. Used as a comparison operator (3 < 5 is true), as the opening delimiter for generics (Array<string>), and to open HTML/JSX tags (<div>).",
      example: "const items: Array<string> = []; // < opens the generic type parameter",
    },
    es: {
      word: "less than",
      definition: "El caracter <. Se usa como operador de comparacion (3 < 5 es true), como delimitador de apertura de genericos (Array<string>) y para abrir etiquetas HTML/JSX (<div>).",
      example: "const items: Array<string> = []; // < opens the generic type parameter",
    },
  },
  {
    slug: "minus-sign",
    category: "symbols",
    related: ["plus-sign", "operator", "dash", "hyphen"],
    en: {
      word: "minus sign",
      definition: "The - character used as an arithmetic subtraction operator. Developers say 'minus' when reading arithmetic expressions aloud.",
      example: "const remaining = total - used; // minus sign subtracts used from total",
    },
    es: {
      word: "minus sign",
      definition: "El caracter - usado como operador aritmetico de resta. Los developers dicen 'minus' al leer expresiones aritmeticas en voz alta.",
      example: "const remaining = total - used; // minus sign subtracts used from total",
    },
  },
  {
    slug: "parentheses",
    category: "symbols",
    related: ["curly-braces", "square-brackets", "function", "operator"],
    en: {
      word: "parentheses",
      definition: "The ( ) characters, also called 'parens' for short. Used to call functions, group expressions to control precedence, and define parameters in function signatures.",
      example: "Math.max(a, b) uses parentheses to pass arguments to the function.",
    },
    es: {
      word: "parentheses",
      definition: "Los caracteres ( ), tambien llamados 'parens'. Se usan para llamar funciones, agrupar expresiones para controlar la precedencia y definir parametros en firmas de funciones.",
      example: "Math.max(a, b) uses parentheses to pass arguments to the function.",
    },
  },
  {
    slug: "percent-sign",
    category: "symbols",
    related: ["operator"],
    en: {
      word: "percent sign",
      definition: "The % character. In most programming languages it is the modulo operator, which returns the remainder of a division. In URL encoding, % introduces encoded characters (%20 is a space).",
      example: "if (index % 2 === 0) { /* even index */ } // % is the modulo operator",
    },
    es: {
      word: "percent sign",
      definition: "El caracter %. En la mayoria de lenguajes de programacion es el operador modulo, que devuelve el resto de una division. En codificacion de URLs, % introduce caracteres codificados (%20 es un espacio).",
      example: "if (index % 2 === 0) { /* even index */ } // % is the modulo operator",
    },
  },
  {
    slug: "period",
    category: "symbols",
    related: ["dot", "ellipsis"],
    en: {
      word: "period",
      definition: "The . character used in prose and grammar to end a sentence. In programming contexts the same character is called 'dot' when used for property access. Knowing both names helps in code review conversations.",
      example: "End every English sentence with a period.",
    },
    es: {
      word: "period",
      definition: "El caracter . usado en prosa y gramatica para terminar una oracion. En contextos de programacion el mismo caracter se llama 'dot' cuando se usa para acceder a propiedades. Conocer ambos nombres ayuda en conversaciones de code review.",
      example: "End every English sentence with a period.",
    },
  },
  {
    slug: "pipe-symbol",
    category: "symbols",
    related: ["operator", "union"],
    en: {
      word: "pipe",
      definition: "The | character. In shell it pipes the output of one command into the next. In TypeScript it separates union type members (string | number). In most languages || is the logical OR operator.",
      example: "type ID = string | number; // pipe separates union members",
    },
    es: {
      word: "pipe",
      definition: "El caracter |. En shell redirige la salida de un comando hacia el siguiente. En TypeScript separa los miembros de un tipo union (string | number). En la mayoria de lenguajes || es el operador OR logico.",
      example: "type ID = string | number; // pipe separates union members",
    },
  },
  {
    slug: "plus-sign",
    category: "symbols",
    related: ["minus-sign", "operator"],
    en: {
      word: "plus sign",
      definition: "The + character. Used as the addition operator for numbers and the concatenation operator for strings. In regex, + means 'one or more'. Developers say 'plus' when reading expressions aloud.",
      example: "const full = firstName + ' ' + lastName; // + concatenates strings",
    },
    es: {
      word: "plus sign",
      definition: "El caracter +. Se usa como operador de suma para numeros y como operador de concatenacion para cadenas. En regex, + significa 'uno o mas'. Los developers dicen 'plus' al leer expresiones en voz alta.",
      example: "const full = firstName + ' ' + lastName; // + concatenates strings",
    },
  },
  {
    slug: "question-mark",
    category: "symbols",
    related: ["operator", "optional-parameter"],
    en: {
      word: "question mark",
      definition: "The ? character. In TypeScript it marks optional properties and parameters (name?: string). The ternary operator uses ? to separate the condition from the true branch. In URLs it starts the query string.",
      example: "function greet(name?: string) {} // ? makes the parameter optional",
    },
    es: {
      word: "question mark",
      definition: "El caracter ?. En TypeScript marca propiedades y parametros opcionales (name?: string). El operador ternario usa ? para separar la condicion de la rama verdadera. En URLs inicia la cadena de consulta.",
      example: "function greet(name?: string) {} // ? makes the parameter optional",
    },
  },
  {
    slug: "quotation-marks",
    category: "symbols",
    related: ["double-quote", "single-quote", "string"],
    en: {
      word: "quotation marks",
      definition: "The general term for characters used to delimit quoted text. In programming this includes double quotes (\"), single quotes ('), and backticks (`). Each has different conventions depending on the language.",
      example: "Python accepts both 'hello' and \"hello\" as string literals.",
    },
    es: {
      word: "quotation marks",
      definition: "El termino general para los caracteres usados para delimitar texto citado. En programacion incluye comillas dobles (\"), comillas simples (') y backticks (`). Cada uno tiene convenciones distintas segun el lenguaje.",
      example: "Python accepts both 'hello' and \"hello\" as string literals.",
    },
  },
  {
    slug: "semicolon",
    category: "symbols",
    related: ["colon", "statement"],
    en: {
      word: "semicolon",
      definition: "The ; character. In C, Java, and many other languages it terminates a statement. In JavaScript it is optional (automatic semicolon insertion exists), but many style guides require it. In CSS it separates declarations.",
      example: "const x = 5; // semicolon ends the statement",
    },
    es: {
      word: "semicolon",
      definition: "El caracter ;. En C, Java y muchos otros lenguajes termina una sentencia. En JavaScript es opcional (existe la insercion automatica de punto y coma), pero muchas guias de estilo lo exigen. En CSS separa declaraciones.",
      example: "const x = 5; // semicolon ends the statement",
    },
  },
  {
    slug: "single-quote",
    category: "symbols",
    related: ["double-quote", "quotation-marks", "string", "apostrophe"],
    en: {
      word: "single quote",
      definition: "The ' character used to delimit string literals in many languages including Python, Ruby, and JavaScript. Identical in shape to an apostrophe. Many JS/TS style guides prefer single quotes over double quotes.",
      example: "const lang = 'TypeScript'; // single quotes delimit the string",
    },
    es: {
      word: "single quote",
      definition: "El caracter ' usado para delimitar cadenas de texto en muchos lenguajes como Python, Ruby y JavaScript. Es identico en forma al apostrofo. Muchas guias de estilo de JS/TS prefieren comillas simples sobre comillas dobles.",
      example: "const lang = 'TypeScript'; // single quotes delimit the string",
    },
  },
  {
    slug: "square-brackets",
    category: "symbols",
    related: ["array", "curly-braces", "parentheses"],
    en: {
      word: "square brackets",
      definition: "The [ ] characters, also called 'brackets'. Used to define array literals, access elements by index (arr[0]), and in TypeScript to denote array types (string[]).",
      example: "const first = items[0]; // square brackets access the first element",
    },
    es: {
      word: "square brackets",
      definition: "Los caracteres [ ], tambien llamados 'brackets'. Se usan para definir arrays literales, acceder a elementos por indice (arr[0]) y en TypeScript para denotar tipos de array (string[]).",
      example: "const first = items[0]; // square brackets access the first element",
    },
  },
  {
    slug: "tilde",
    category: "symbols",
    related: ["operator"],
    en: {
      word: "tilde",
      definition: "The ~ character. In most languages it is the bitwise NOT operator. In npm/package.json it means 'patch-compatible version'. In Unix-like systems ~ is shorthand for the home directory.",
      example: "cd ~ takes you to your home directory in a Unix terminal.",
    },
    es: {
      word: "tilde",
      definition: "El caracter ~. En la mayoria de lenguajes es el operador NOT a nivel de bits. En npm/package.json significa 'version compatible en parche'. En sistemas tipo Unix ~ es un atajo para el directorio home.",
      example: "cd ~ takes you to your home directory in a Unix terminal.",
    },
  },
  {
    slug: "underscore",
    category: "symbols",
    related: ["dash", "hyphen", "variable"],
    en: {
      word: "underscore",
      definition: "The _ character. Used as a word separator in snake_case naming. A leading underscore (_name) conventionally signals a private or internal identifier. A standalone _ is often used as a throwaway variable.",
      example: "const [value, _setValue] = useState(0); // _ marks the setter as unused",
    },
    es: {
      word: "underscore",
      definition: "El caracter _. Se usa como separador de palabras en snake_case. Un guion bajo al inicio (_name) senala convencionalmente un identificador privado o interno. Un _ solo se usa a menudo como variable desechable.",
      example: "const [value, _setValue] = useState(0); // _ marks the setter as unused",
    },
  },

  // ── syntax ───────────────────────────────────────────────────────────────
  {
    slug: "assignment",
    category: "syntax",
    related: ["variable", "constant", "equals-sign", "declaration"],
    en: {
      word: "assignment",
      definition: "The operation of giving a variable a value using the = operator. After assignment, the variable holds that value until it is assigned again.",
      example: "let count = 0; // assignment gives count the value 0",
    },
    es: {
      word: "assignment",
      definition: "La operacion de dar un valor a una variable usando el operador =. Tras la asignacion, la variable tiene ese valor hasta que se le asigne otro.",
      example: "let count = 0; // assignment gives count the value 0",
    },
  },
  {
    slug: "attribute",
    category: "syntax",
    related: ["property", "field", "class"],
    en: {
      word: "attribute",
      definition: "In object-oriented programming, an attribute is a named data value stored on an object or class instance. In HTML, attributes provide additional information about elements (e.g. class, id, href).",
      example: "The href attribute on an <a> tag defines the link destination.",
    },
    es: {
      word: "attribute",
      definition: "En programacion orientada a objetos, un atributo es un valor de datos nombrado almacenado en un objeto o instancia de clase. En HTML, los atributos proporcionan informacion adicional sobre elementos (por ejemplo, class, id, href).",
      example: "The href attribute on an <a> tag defines the link destination.",
    },
  },
  {
    slug: "block",
    category: "syntax",
    related: ["curly-braces", "scope", "statement"],
    en: {
      word: "block",
      definition: "A group of statements enclosed in curly braces { } that is treated as a single unit. Blocks define the body of functions, if statements, loops, and other control structures. Variables declared inside a block are scoped to it.",
      example: "if (isValid) { const result = process(); return result; } // the braces form a block",
    },
    es: {
      word: "block",
      definition: "Un grupo de sentencias encerradas en llaves { } que se trata como una unidad. Los bloques definen el cuerpo de funciones, sentencias if, bucles y otras estructuras de control. Las variables declaradas dentro de un bloque tienen ese alcance.",
      example: "if (isValid) { const result = process(); return result; } // the braces form a block",
    },
  },
  {
    slug: "boolean",
    category: "syntax",
    related: ["type", "operator", "condition"],
    en: {
      word: "boolean",
      definition: "A data type with only two possible values: true or false. Booleans are used in conditions, flags, and logical expressions. Named after mathematician George Boole.",
      example: "const isActive: boolean = true;",
    },
    es: {
      word: "boolean",
      definition: "Un tipo de dato con solo dos valores posibles: true o false. Los booleanos se usan en condiciones, banderas y expresiones logicas. Nombrado en honor al matematico George Boole.",
      example: "const isActive: boolean = true;",
    },
  },
  {
    slug: "call",
    category: "syntax",
    related: ["function", "method", "argument", "parentheses"],
    wordForms: [
      {
        form: "call",
        partOfSpeech: "verb (infinitive)",
        en: "To invoke a function or method",
        es: "Invocar una funcion o metodo",
        example: "You need to call the function with the correct arguments.",
      },
      {
        form: "called",
        partOfSpeech: "past tense",
        en: "Invoked a function or method",
        es: "Invoco una funcion o metodo",
        example: "The callback was called after the request completed.",
      },
      {
        form: "calling",
        partOfSpeech: "gerund",
        en: "In the process of invoking a function",
        es: "En proceso de invocar una funcion",
        example: "Calling an async function without await can lead to unhandled promises.",
      },
    ],
    en: {
      word: "call",
      definition: "To invoke a function or method so that it executes. You call a function by writing its name followed by parentheses containing any arguments.",
      example: "console.log('hello'); // calling the log method on console",
    },
    es: {
      word: "call",
      definition: "Invocar una funcion o metodo para que se ejecute. Se llama a una funcion escribiendo su nombre seguido de parentesis con los argumentos.",
      example: "console.log('hello'); // calling the log method on console",
    },
  },
  {
    slug: "cast",
    category: "syntax",
    related: ["type", "convert", "type-annotation"],
    wordForms: [
      {
        form: "cast",
        partOfSpeech: "verb (infinitive)",
        en: "To convert a value to a different type",
        es: "Convertir un valor a un tipo diferente",
        example: "You can cast a number to a string using String(n).",
      },
      {
        form: "cast",
        partOfSpeech: "past tense",
        en: "Converted a value to a different type",
        es: "Convirtio un valor a un tipo diferente",
        example: "The value was cast to an integer before the comparison.",
      },
      {
        form: "casting",
        partOfSpeech: "gerund",
        en: "Converting a value to a different type",
        es: "Convirtiendo un valor a un tipo diferente",
        example: "Casting a float to an int truncates the decimal part.",
      },
    ],
    en: {
      word: "cast",
      definition: "To convert a value from one type to another. In TypeScript the 'as' keyword performs a type cast. In other languages you use explicit cast syntax like (int) value.",
      example: "const n = value as number; // TypeScript type cast using 'as'",
    },
    es: {
      word: "cast",
      definition: "Convertir un valor de un tipo a otro. En TypeScript la palabra clave 'as' realiza un cast de tipo. En otros lenguajes se usa sintaxis de cast explicita como (int) value.",
      example: "const n = value as number; // TypeScript type cast using 'as'",
    },
  },
  {
    slug: "condition",
    category: "syntax",
    related: ["boolean", "if", "operator"],
    en: {
      word: "condition",
      definition: "An expression that evaluates to true or false, used to control the flow of a program. Conditions appear in if statements, while loops, and ternary expressions.",
      example: "if (age >= 18) { // age >= 18 is the condition }",
    },
    es: {
      word: "condition",
      definition: "Una expresion que se evalua como true o false, usada para controlar el flujo de un programa. Las condiciones aparecen en sentencias if, bucles while y expresiones ternarias.",
      example: "if (age >= 18) { // age >= 18 is the condition }",
    },
  },
  {
    slug: "declaration",
    category: "syntax",
    related: ["variable", "constant", "function", "assignment"],
    en: {
      word: "declaration",
      definition: "A statement that introduces a new name into a program, such as a variable, function, or class. In TypeScript, a declaration may also include a type annotation.",
      example: "let username: string; // this is a variable declaration (no assignment yet)",
    },
    es: {
      word: "declaration",
      definition: "Una sentencia que introduce un nuevo nombre en un programa, como una variable, funcion o clase. En TypeScript, una declaracion puede incluir tambien una anotacion de tipo.",
      example: "let username: string; // this is a variable declaration (no assignment yet)",
    },
  },
  {
    slug: "default-value",
    category: "syntax",
    related: ["parameter", "optional-parameter", "null"],
    en: {
      word: "default value",
      definition: "A value that a parameter or variable takes when none is explicitly provided. In JavaScript and TypeScript, function parameters can have default values assigned with =.",
      example: "function greet(name = 'World') { return `Hello, ${name}!`; }",
    },
    es: {
      word: "default value",
      definition: "El valor que toma un parametro o variable cuando no se proporciona ninguno explicitamente. En JavaScript y TypeScript, los parametros de funcion pueden tener valores por defecto asignados con =.",
      example: "function greet(name = 'World') { return `Hello, ${name}!`; }",
    },
  },
  {
    slug: "field",
    category: "syntax",
    related: ["property", "attribute", "class", "object"],
    en: {
      word: "field",
      definition: "A named piece of data stored in a class, struct, or database record. In object-oriented languages, fields hold the state of an object. In databases, a field is a column in a table.",
      example: "class User { name: string; email: string; } // name and email are fields",
    },
    es: {
      word: "field",
      definition: "Un dato nombrado almacenado en una clase, estructura o registro de base de datos. En lenguajes orientados a objetos, los fields guardan el estado de un objeto. En bases de datos, un field es una columna de una tabla.",
      example: "class User { name: string; email: string; } // name and email are fields",
    },
  },
  {
    slug: "generic",
    category: "syntax",
    related: ["type", "type-annotation", "less-than", "greater-than"],
    en: {
      word: "generic",
      definition: "A way to write code that works with any type, using a type parameter as a placeholder. Generics allow you to create reusable, type-safe functions, classes, and interfaces.",
      example: "function identity<T>(value: T): T { return value; } // T is the generic type parameter",
    },
    es: {
      word: "generic",
      definition: "Una forma de escribir codigo que funciona con cualquier tipo, usando un parametro de tipo como marcador de posicion. Los genericos permiten crear funciones, clases e interfaces reutilizables y con tipos seguros.",
      example: "function identity<T>(value: T): T { return value; } // T is the generic type parameter",
    },
  },
  {
    slug: "import",
    category: "syntax",
    related: ["module", "export", "dependency"],
    en: {
      word: "import",
      definition: "A statement that brings a module, function, class, or value from another file or package into the current file so it can be used.",
      example: "import { useState } from 'react'; // imports useState from the react package",
    },
    es: {
      word: "import",
      definition: "Una sentencia que trae un modulo, funcion, clase o valor desde otro archivo o paquete al archivo actual para poder usarlo.",
      example: "import { useState } from 'react'; // imports useState from the react package",
    },
  },
  {
    slug: "keyword",
    category: "syntax",
    related: ["statement", "declaration", "reserved-word"],
    en: {
      word: "keyword",
      definition: "A reserved word in a programming language that has a special meaning and cannot be used as an identifier. Examples include if, else, return, class, and const.",
      example: "You cannot use 'class' as a variable name because it is a keyword.",
    },
    es: {
      word: "keyword",
      definition: "Una palabra reservada en un lenguaje de programacion que tiene un significado especial y no puede usarse como identificador. Ejemplos: if, else, return, class y const.",
      example: "You cannot use 'class' as a variable name because it is a keyword.",
    },
  },
  {
    slug: "literal",
    category: "syntax",
    related: ["value", "string", "boolean", "null"],
    en: {
      word: "literal",
      definition: "A fixed value written directly in the source code, such as a number (42), string ('hello'), boolean (true), or array ([1, 2, 3]). Literals represent their own value without needing a variable.",
      example: "const pi = 3.14159; // 3.14159 is a numeric literal",
    },
    es: {
      word: "literal",
      definition: "Un valor fijo escrito directamente en el codigo fuente, como un numero (42), cadena ('hello'), booleano (true) o array ([1, 2, 3]). Los literales representan su propio valor sin necesitar una variable.",
      example: "const pi = 3.14159; // 3.14159 is a numeric literal",
    },
  },
  {
    slug: "null",
    category: "syntax",
    related: ["value", "default-value", "boolean"],
    en: {
      word: "null",
      definition: "A special value meaning 'no value' or 'empty'. In many languages null represents the intentional absence of an object value. In TypeScript, null and undefined are distinct types.",
      example: "let user: User | null = null; // null means no user is loaded yet",
    },
    es: {
      word: "null",
      definition: "Un valor especial que significa 'sin valor' o 'vacio'. En muchos lenguajes null representa la ausencia intencional de un valor de objeto. En TypeScript, null y undefined son tipos distintos.",
      example: "let user: User | null = null; // null means no user is loaded yet",
    },
  },
  {
    slug: "operator",
    category: "syntax",
    related: ["expression", "boolean", "assignment", "equals-sign"],
    en: {
      word: "operator",
      definition: "A symbol or keyword that performs an operation on one or more values. Common operators include arithmetic (+, -, *, /), comparison (===, !==, <, >), logical (&&, ||, !), and assignment (=).",
      example: "const result = a + b; // + is the addition operator",
    },
    es: {
      word: "operator",
      definition: "Un simbolo o palabra clave que realiza una operacion sobre uno o mas valores. Los operadores comunes incluyen aritmeticos (+, -, *, /), de comparacion (===, !==, <, >), logicos (&&, ||, !) y de asignacion (=).",
      example: "const result = a + b; // + is the addition operator",
    },
  },
  {
    slug: "optional-parameter",
    category: "syntax",
    related: ["parameter", "default-value", "question-mark"],
    en: {
      word: "optional parameter",
      definition: "A function parameter that does not need to be provided by the caller. In TypeScript it is marked with a ? after the name. The function must handle the case where the value is undefined.",
      example: "function log(message: string, level?: string) {} // level is optional",
    },
    es: {
      word: "optional parameter",
      definition: "Un parametro de funcion que no necesita ser proporcionado por quien llama. En TypeScript se marca con un ? despues del nombre. La funcion debe manejar el caso en que el valor sea undefined.",
      example: "function log(message: string, level?: string) {} // level is optional",
    },
  },
  {
    slug: "property",
    category: "syntax",
    related: ["object", "field", "attribute", "dot"],
    en: {
      word: "property",
      definition: "A named value associated with an object. Properties are accessed using dot notation (object.property) or bracket notation (object['property']).",
      example: "console.log(user.name); // name is a property of the user object",
    },
    es: {
      word: "property",
      definition: "Un valor nombrado asociado a un objeto. Se accede a las propiedades usando notacion de punto (object.property) o notacion de corchetes (object['property']).",
      example: "console.log(user.name); // name is a property of the user object",
    },
  },
  {
    slug: "return",
    category: "syntax",
    related: ["return-value", "function", "keyword"],
    wordForms: [
      {
        form: "return",
        partOfSpeech: "verb (infinitive)",
        en: "To send a value back from a function to the caller",
        es: "Devolver un valor desde una funcion al codigo que la llamo",
        example: "The function should return the total price.",
      },
      {
        form: "returned",
        partOfSpeech: "past tense",
        en: "Sent a value back from a function",
        es: "Devolvio un valor desde una funcion",
        example: "The API call returned a 200 status code.",
      },
      {
        form: "returning",
        partOfSpeech: "gerund",
        en: "In the process of sending a value back",
        es: "En proceso de devolver un valor",
        example: "Returning early from a function avoids deep nesting.",
      },
    ],
    en: {
      word: "return",
      definition: "The 'return' keyword exits a function and optionally sends a value back to the caller. Execution stops at the return statement and control passes back to where the function was called.",
      example: "function add(a: number, b: number): number { return a + b; }",
    },
    es: {
      word: "return",
      definition: "La palabra clave 'return' sale de una funcion y opcionalmente devuelve un valor al codigo que la llamo. La ejecucion se detiene en la sentencia return y el control vuelve al lugar donde se llamo a la funcion.",
      example: "function add(a: number, b: number): number { return a + b; }",
    },
  },
  {
    slug: "string",
    category: "syntax",
    related: ["type", "literal", "single-quote", "double-quote", "backtick"],
    en: {
      word: "string",
      definition: "A data type that represents a sequence of characters, such as text. Strings are delimited by quotes (' ', \" \", or ` ` depending on the language) and are one of the most fundamental data types.",
      example: "const name: string = 'Alice'; // 'Alice' is a string value",
    },
    es: {
      word: "string",
      definition: "Un tipo de dato que representa una secuencia de caracteres, como texto. Las cadenas se delimitan con comillas (' ', \" \" o ` ` segun el lenguaje) y son uno de los tipos de datos mas fundamentales.",
      example: "const name: string = 'Alice'; // 'Alice' is a string value",
    },
  },
  {
    slug: "type-annotation",
    category: "syntax",
    related: ["type", "declaration", "colon", "generic"],
    en: {
      word: "type annotation",
      definition: "Syntax that explicitly states the type of a variable, parameter, or return value. In TypeScript, type annotations use a colon followed by the type name.",
      example: "function greet(name: string): string { return 'Hello, ' + name; }",
    },
    es: {
      word: "type annotation",
      definition: "Sintaxis que declara explicitamente el tipo de una variable, parametro o valor de retorno. En TypeScript, las anotaciones de tipo usan dos puntos seguidos del nombre del tipo.",
      example: "function greet(name: string): string { return 'Hello, ' + name; }",
    },
  },
  {
    slug: "value",
    category: "syntax",
    related: ["variable", "literal", "assignment", "return-value"],
    en: {
      word: "value",
      definition: "A piece of data that a variable holds or an expression evaluates to. Values have types (number, string, boolean, object, etc.) and can be passed to functions, stored in variables, or returned.",
      example: "The expression 2 + 3 evaluates to the value 5.",
    },
    es: {
      word: "value",
      definition: "Un dato que una variable contiene o al que una expresion se evalua. Los valores tienen tipos (number, string, boolean, object, etc.) y pueden pasarse a funciones, almacenarse en variables o devolverse.",
      example: "The expression 2 + 3 evaluates to the value 5.",
    },
  },

  // ── keywords ─────────────────────────────────────────────────────────────
  {
    slug: "async",
    category: "keywords",
    related: ["await", "promise", "callback"],
    en: {
      word: "async",
      definition: "A keyword that marks a function as asynchronous, meaning it can perform non-blocking operations. An async function always returns a Promise.",
      example: "async function fetchUser(id: number) { return await api.get(id); }",
    },
    es: {
      word: "async",
      definition: "Una palabra clave que marca una funcion como asincrona, lo que significa que puede realizar operaciones no bloqueantes. Una funcion async siempre devuelve una Promise.",
      example: "async function fetchUser(id: number) { return await api.get(id); }",
    },
  },
  {
    slug: "await",
    category: "keywords",
    related: ["async", "promise"],
    en: {
      word: "await",
      definition: "A keyword used inside an async function to pause execution until a Promise resolves. Code after await runs only when the awaited operation finishes.",
      example: "const user = await fetchUser(42); // waits for the promise to resolve",
    },
    es: {
      word: "await",
      definition: "Una palabra clave usada dentro de una funcion async para pausar la ejecucion hasta que una Promise se resuelva. El codigo despues de await solo se ejecuta cuando la operacion termina.",
      example: "const user = await fetchUser(42); // waits for the promise to resolve",
    },
  },
  {
    slug: "break",
    category: "keywords",
    related: ["loop", "switch", "continue"],
    en: {
      word: "break",
      definition: "A keyword that immediately exits the nearest enclosing loop or switch statement. Execution continues at the statement after the loop or switch.",
      example: "for (const item of items) { if (item === target) break; }",
    },
    es: {
      word: "break",
      definition: "Una palabra clave que sale inmediatamente del bucle o sentencia switch mas cercano. La ejecucion continua en la sentencia siguiente al bucle o switch.",
      example: "for (const item of items) { if (item === target) break; }",
    },
  },
  {
    slug: "case",
    category: "keywords",
    related: ["switch", "default", "break"],
    en: {
      word: "case",
      definition: "A keyword used inside a switch statement to define a branch that runs when the switch expression matches the case value.",
      example: "switch (status) { case 'ok': return 200; case 'error': return 500; }",
    },
    es: {
      word: "case",
      definition: "Una palabra clave usada dentro de una sentencia switch para definir una rama que se ejecuta cuando la expresion del switch coincide con el valor del case.",
      example: "switch (status) { case 'ok': return 200; case 'error': return 500; }",
    },
  },
  {
    slug: "catch",
    category: "keywords",
    related: ["try", "finally", "throw", "exception", "error"],
    en: {
      word: "catch",
      definition: "A keyword that defines a block of code to run if an error is thrown in the corresponding try block. The catch block receives the error object.",
      example: "try { await fetch(url); } catch (err) { console.error(err); }",
    },
    es: {
      word: "catch",
      definition: "Una palabra clave que define un bloque de codigo que se ejecuta si se lanza un error en el bloque try correspondiente. El bloque catch recibe el objeto de error.",
      example: "try { await fetch(url); } catch (err) { console.error(err); }",
    },
  },
  {
    slug: "const",
    category: "keywords",
    related: ["let", "var", "variable", "constant"],
    en: {
      word: "const",
      definition: "A keyword that declares a block-scoped variable whose binding cannot be reassigned after initialization. The value itself may still be mutable (e.g. you can push to a const array).",
      example: "const MAX_RETRIES = 3; // the binding MAX_RETRIES cannot be reassigned",
    },
    es: {
      word: "const",
      definition: "Una palabra clave que declara una variable de alcance de bloque cuya referencia no puede reasignarse tras la inicializacion. El valor en si puede seguir siendo mutable (por ejemplo, puedes hacer push en un array const).",
      example: "const MAX_RETRIES = 3; // the binding MAX_RETRIES cannot be reassigned",
    },
  },
  {
    slug: "continue",
    category: "keywords",
    related: ["loop", "break", "for"],
    en: {
      word: "continue",
      definition: "A keyword that skips the rest of the current loop iteration and jumps to the next one. Unlike break, continue does not exit the loop.",
      example: "for (const n of numbers) { if (n < 0) continue; process(n); }",
    },
    es: {
      word: "continue",
      definition: "Una palabra clave que omite el resto de la iteracion actual del bucle y salta a la siguiente. A diferencia de break, continue no sale del bucle.",
      example: "for (const n of numbers) { if (n < 0) continue; process(n); }",
    },
  },
  {
    slug: "default",
    category: "keywords",
    related: ["switch", "case", "default-value"],
    en: {
      word: "default",
      definition: "A keyword with two main uses: in a switch statement it defines the branch that runs when no case matches; in ES modules it marks the default export of a file.",
      example: "switch (role) { case 'admin': return true; default: return false; }",
    },
    es: {
      word: "default",
      definition: "Una palabra clave con dos usos principales: en una sentencia switch define la rama que se ejecuta cuando ningun case coincide; en modulos ES marca la exportacion por defecto de un archivo.",
      example: "switch (role) { case 'admin': return true; default: return false; }",
    },
  },
  {
    slug: "else",
    category: "keywords",
    related: ["if", "condition", "boolean"],
    en: {
      word: "else",
      definition: "A keyword that defines the block of code to run when the condition in the preceding if statement is false.",
      example: "if (isLoggedIn) { showDashboard(); } else { showLogin(); }",
    },
    es: {
      word: "else",
      definition: "Una palabra clave que define el bloque de codigo que se ejecuta cuando la condicion de la sentencia if anterior es false.",
      example: "if (isLoggedIn) { showDashboard(); } else { showLogin(); }",
    },
  },
  {
    slug: "enum",
    category: "keywords",
    related: ["type", "constant", "declaration"],
    en: {
      word: "enum",
      definition: "A keyword that defines a set of named constant values. Enums make code more readable by replacing magic strings or numbers with descriptive names.",
      example: "enum Direction { Up, Down, Left, Right }",
    },
    es: {
      word: "enum",
      definition: "Una palabra clave que define un conjunto de valores constantes nombrados. Los enums hacen el codigo mas legible reemplazando cadenas o numeros magicos por nombres descriptivos.",
      example: "enum Direction { Up, Down, Left, Right }",
    },
  },
  {
    slug: "export",
    category: "keywords",
    related: ["import", "module"],
    en: {
      word: "export",
      definition: "A keyword that makes a function, class, or variable available to other modules. A file can have multiple named exports and one default export.",
      example: "export function add(a: number, b: number) { return a + b; }",
    },
    es: {
      word: "export",
      definition: "Una palabra clave que hace que una funcion, clase o variable este disponible para otros modulos. Un archivo puede tener multiples exportaciones nombradas y una exportacion por defecto.",
      example: "export function add(a: number, b: number) { return a + b; }",
    },
  },
  {
    slug: "extends",
    category: "keywords",
    related: ["class", "interface", "inheritance"],
    en: {
      word: "extends",
      definition: "A keyword used to create a subclass that inherits from a parent class, or to extend an interface. The subclass gains all properties and methods of the parent.",
      example: "class Admin extends User { role = 'admin'; }",
    },
    es: {
      word: "extends",
      definition: "Una palabra clave usada para crear una subclase que hereda de una clase padre, o para extender una interfaz. La subclase obtiene todas las propiedades y metodos del padre.",
      example: "class Admin extends User { role = 'admin'; }",
    },
  },
  {
    slug: "false",
    category: "keywords",
    related: ["true", "boolean", "condition"],
    en: {
      word: "false",
      definition: "One of the two boolean literal values. Represents a logically false condition. In JavaScript, false is also a falsy value that makes if conditions fail.",
      example: "const isEnabled = false; // the flag is turned off",
    },
    es: {
      word: "false",
      definition: "Uno de los dos valores literales booleanos. Representa una condicion logicamente falsa. En JavaScript, false tambien es un valor falsy que hace que las condiciones if fallen.",
      example: "const isEnabled = false; // the flag is turned off",
    },
  },
  {
    slug: "finally",
    category: "keywords",
    related: ["try", "catch", "exception"],
    en: {
      word: "finally",
      definition: "A keyword that defines a block of code that always runs after a try/catch block, regardless of whether an error was thrown. Used to clean up resources like open connections.",
      example: "try { connect(); } catch (e) { log(e); } finally { disconnect(); }",
    },
    es: {
      word: "finally",
      definition: "Una palabra clave que define un bloque de codigo que siempre se ejecuta despues de un bloque try/catch, independientemente de si se lanzo un error. Se usa para liberar recursos como conexiones abiertas.",
      example: "try { connect(); } catch (e) { log(e); } finally { disconnect(); }",
    },
  },
  {
    slug: "for",
    category: "keywords",
    related: ["loop", "while", "continue", "break", "iteration"],
    en: {
      word: "for",
      definition: "A keyword that begins a loop. The classic for loop has an initializer, condition, and increment. Modern JavaScript also has for...of (iterates values) and for...in (iterates keys).",
      example: "for (let i = 0; i < 10; i++) { console.log(i); }",
    },
    es: {
      word: "for",
      definition: "Una palabra clave que inicia un bucle. El bucle for clasico tiene un inicializador, condicion e incremento. JavaScript moderno tambien tiene for...of (itera valores) y for...in (itera claves).",
      example: "for (let i = 0; i < 10; i++) { console.log(i); }",
    },
  },
  {
    slug: "if",
    category: "keywords",
    related: ["else", "condition", "boolean"],
    en: {
      word: "if",
      definition: "A keyword that begins a conditional statement. The block after if runs only when the condition is true.",
      example: "if (score > 90) { return 'A'; }",
    },
    es: {
      word: "if",
      definition: "Una palabra clave que inicia una sentencia condicional. El bloque despues de if solo se ejecuta cuando la condicion es true.",
      example: "if (score > 90) { return 'A'; }",
    },
  },
  {
    slug: "implements",
    category: "keywords",
    related: ["interface", "class", "extends"],
    en: {
      word: "implements",
      definition: "A TypeScript keyword that declares a class will fulfill all the requirements of an interface. If the class is missing any required member, TypeScript reports a compile error.",
      example: "class EmailService implements INotifier { send(msg: string) { /* ... */ } }",
    },
    es: {
      word: "implements",
      definition: "Una palabra clave de TypeScript que declara que una clase cumplira todos los requisitos de una interfaz. Si a la clase le falta algun miembro requerido, TypeScript reporta un error de compilacion.",
      example: "class EmailService implements INotifier { send(msg: string) { /* ... */ } }",
    },
  },
  {
    slug: "in",
    category: "keywords",
    related: ["for", "operator", "object"],
    en: {
      word: "in",
      definition: "A keyword used in for...in loops to iterate over the enumerable keys of an object, and as an operator to check whether a property exists in an object.",
      example: "if ('name' in user) { console.log(user.name); }",
    },
    es: {
      word: "in",
      definition: "Una palabra clave usada en bucles for...in para iterar sobre las claves enumerables de un objeto, y como operador para comprobar si una propiedad existe en un objeto.",
      example: "if ('name' in user) { console.log(user.name); }",
    },
  },
  {
    slug: "let",
    category: "keywords",
    related: ["const", "var", "variable"],
    en: {
      word: "let",
      definition: "A keyword that declares a block-scoped variable that can be reassigned. Prefer const when you do not need to reassign; use let only when the value must change.",
      example: "let count = 0; count += 1; // let allows reassignment",
    },
    es: {
      word: "let",
      definition: "Una palabra clave que declara una variable de alcance de bloque que puede reasignarse. Prefiere const cuando no necesitas reasignar; usa let solo cuando el valor deba cambiar.",
      example: "let count = 0; count += 1; // let allows reassignment",
    },
  },
  {
    slug: "new",
    category: "keywords",
    related: ["class", "instance", "constructor"],
    en: {
      word: "new",
      definition: "A keyword that creates a new instance of a class or constructor function. It allocates memory, calls the constructor, and returns the new object.",
      example: "const date = new Date(); // creates a new Date instance",
    },
    es: {
      word: "new",
      definition: "Una palabra clave que crea una nueva instancia de una clase o funcion constructora. Asigna memoria, llama al constructor y devuelve el nuevo objeto.",
      example: "const date = new Date(); // creates a new Date instance",
    },
  },
  {
    slug: "private",
    category: "keywords",
    related: ["public", "protected", "class", "encapsulation"],
    en: {
      word: "private",
      definition: "An access modifier keyword that restricts a class member to be accessible only within the class itself. In TypeScript it is enforced at compile time.",
      example: "class BankAccount { private balance = 0; }",
    },
    es: {
      word: "private",
      definition: "Una palabra clave modificadora de acceso que restringe un miembro de clase para que solo sea accesible dentro de la propia clase. En TypeScript se aplica en tiempo de compilacion.",
      example: "class BankAccount { private balance = 0; }",
    },
  },
  {
    slug: "protected",
    category: "keywords",
    related: ["private", "public", "class", "extends"],
    en: {
      word: "protected",
      definition: "An access modifier keyword that allows a class member to be accessed within the class and its subclasses, but not from outside.",
      example: "class Animal { protected name: string = ''; }",
    },
    es: {
      word: "protected",
      definition: "Una palabra clave modificadora de acceso que permite acceder a un miembro de clase dentro de la clase y sus subclases, pero no desde fuera.",
      example: "class Animal { protected name: string = ''; }",
    },
  },
  {
    slug: "public",
    category: "keywords",
    related: ["private", "protected", "class"],
    en: {
      word: "public",
      definition: "An access modifier keyword that makes a class member accessible from anywhere. In TypeScript all class members are public by default.",
      example: "class User { public id: number = 0; }",
    },
    es: {
      word: "public",
      definition: "Una palabra clave modificadora de acceso que hace que un miembro de clase sea accesible desde cualquier lugar. En TypeScript todos los miembros de clase son publicos por defecto.",
      example: "class User { public id: number = 0; }",
    },
  },
  {
    slug: "static",
    category: "keywords",
    related: ["class", "method", "property"],
    en: {
      word: "static",
      definition: "A keyword that makes a class method or property belong to the class itself rather than to instances. Static members are accessed on the class, not on objects created from it.",
      example: "class Config { static readonly VERSION = '1.0'; }",
    },
    es: {
      word: "static",
      definition: "Una palabra clave que hace que un metodo o propiedad de clase pertenezca a la clase en si y no a las instancias. Los miembros estaticos se acceden en la clase, no en objetos creados a partir de ella.",
      example: "class Config { static readonly VERSION = '1.0'; }",
    },
  },
  {
    slug: "switch",
    category: "keywords",
    related: ["case", "default", "break", "condition"],
    en: {
      word: "switch",
      definition: "A keyword that begins a multi-branch conditional statement. It evaluates an expression and jumps to the matching case label.",
      example: "switch (day) { case 'Mon': startSprint(); break; }",
    },
    es: {
      word: "switch",
      definition: "Una palabra clave que inicia una sentencia condicional de multiples ramas. Evalua una expresion y salta a la etiqueta case correspondiente.",
      example: "switch (day) { case 'Mon': startSprint(); break; }",
    },
  },
  {
    slug: "this",
    category: "keywords",
    related: ["class", "method", "object", "scope"],
    en: {
      word: "this",
      definition: "A keyword that refers to the current object or execution context. Inside a class method, this refers to the instance. In arrow functions, this is inherited from the enclosing scope.",
      example: "class Counter { count = 0; increment() { this.count += 1; } }",
    },
    es: {
      word: "this",
      definition: "Una palabra clave que hace referencia al objeto o contexto de ejecucion actual. Dentro de un metodo de clase, this se refiere a la instancia. En funciones flecha, this se hereda del alcance que la contiene.",
      example: "class Counter { count = 0; increment() { this.count += 1; } }",
    },
  },
  {
    slug: "throw",
    category: "keywords",
    related: ["catch", "try", "exception", "error"],
    en: {
      word: "throw",
      definition: "A keyword that raises an exception and transfers control to the nearest catch block. You can throw any value, but best practice is to throw an Error object.",
      example: "if (!id) throw new Error('ID is required');",
    },
    es: {
      word: "throw",
      definition: "Una palabra clave que lanza una excepcion y transfiere el control al bloque catch mas cercano. Puedes lanzar cualquier valor, pero la mejor practica es lanzar un objeto Error.",
      example: "if (!id) throw new Error('ID is required');",
    },
  },
  {
    slug: "true",
    category: "keywords",
    related: ["false", "boolean", "condition"],
    en: {
      word: "true",
      definition: "One of the two boolean literal values. Represents a logically true condition. In JavaScript, true is a truthy value that makes if conditions pass.",
      example: "const isReady = true; // the flag is turned on",
    },
    es: {
      word: "true",
      definition: "Uno de los dos valores literales booleanos. Representa una condicion logicamente verdadera. En JavaScript, true es un valor truthy que hace que las condiciones if pasen.",
      example: "const isReady = true; // the flag is turned on",
    },
  },
  {
    slug: "try",
    category: "keywords",
    related: ["catch", "finally", "throw", "exception"],
    en: {
      word: "try",
      definition: "A keyword that begins a block of code to test for errors. If an error is thrown inside the try block, execution jumps to the catch block.",
      example: "try { const data = JSON.parse(input); } catch (e) { handleError(e); }",
    },
    es: {
      word: "try",
      definition: "Una palabra clave que inicia un bloque de codigo para detectar errores. Si se lanza un error dentro del bloque try, la ejecucion salta al bloque catch.",
      example: "try { const data = JSON.parse(input); } catch (e) { handleError(e); }",
    },
  },
  {
    slug: "typeof",
    category: "keywords",
    related: ["type", "operator", "string"],
    en: {
      word: "typeof",
      definition: "A JavaScript operator that returns a string indicating the type of a value at runtime. Possible results include 'string', 'number', 'boolean', 'object', 'function', and 'undefined'.",
      example: "if (typeof value === 'string') { /* safe to call string methods */ }",
    },
    es: {
      word: "typeof",
      definition: "Un operador de JavaScript que devuelve una cadena indicando el tipo de un valor en tiempo de ejecucion. Los resultados posibles incluyen 'string', 'number', 'boolean', 'object', 'function' y 'undefined'.",
      example: "if (typeof value === 'string') { /* safe to call string methods */ }",
    },
  },
  {
    slug: "var",
    category: "keywords",
    related: ["let", "const", "variable", "scope"],
    en: {
      word: "var",
      definition: "An older JavaScript keyword for declaring variables. Unlike let and const, var is function-scoped (not block-scoped) and is hoisted to the top of its function. Prefer const or let in modern code.",
      example: "// Avoid: var x = 5; // function-scoped, can cause bugs",
    },
    es: {
      word: "var",
      definition: "Una palabra clave antigua de JavaScript para declarar variables. A diferencia de let y const, var tiene alcance de funcion (no de bloque) y se eleva al inicio de su funcion. Prefiere const o let en codigo moderno.",
      example: "// Avoid: var x = 5; // function-scoped, can cause bugs",
    },
  },
  {
    slug: "void",
    category: "keywords",
    related: ["return", "type", "null"],
    en: {
      word: "void",
      definition: "In TypeScript, void is a type that represents a function that does not return a meaningful value. A function annotated as void may still return undefined.",
      example: "function logMessage(msg: string): void { console.log(msg); }",
    },
    es: {
      word: "void",
      definition: "En TypeScript, void es un tipo que representa una funcion que no devuelve un valor significativo. Una funcion anotada como void puede devolver undefined.",
      example: "function logMessage(msg: string): void { console.log(msg); }",
    },
  },
  {
    slug: "while",
    category: "keywords",
    related: ["loop", "for", "break", "condition"],
    en: {
      word: "while",
      definition: "A keyword that begins a loop that continues executing as long as its condition is true. If the condition is false from the start, the body never runs.",
      example: "while (queue.length > 0) { process(queue.shift()); }",
    },
    es: {
      word: "while",
      definition: "Una palabra clave que inicia un bucle que continua ejecutandose mientras su condicion sea true. Si la condicion es false desde el inicio, el cuerpo nunca se ejecuta.",
      example: "while (queue.length > 0) { process(queue.shift()); }",
    },
  },
  {
    slug: "yield",
    category: "keywords",
    related: ["function", "iteration", "async"],
    en: {
      word: "yield",
      definition: "A keyword used inside a generator function to pause execution and produce a value. The function resumes from the same point when the next value is requested.",
      example: "function* range(n: number) { for (let i = 0; i < n; i++) yield i; }",
    },
    es: {
      word: "yield",
      definition: "Una palabra clave usada dentro de una funcion generadora para pausar la ejecucion y producir un valor. La funcion se reanuda desde el mismo punto cuando se solicita el siguiente valor.",
      example: "function* range(n: number) { for (let i = 0; i < n; i++) yield i; }",
    },
  },

  // ── code-actions ─────────────────────────────────────────────────────────
  {
    slug: "access",
    category: "code-actions",
    related: ["property", "dot", "square-brackets", "permission"],
    wordForms: [
      {
        form: "access",
        partOfSpeech: "verb (infinitive)",
        en: "To read or retrieve a value from an object or data structure",
        es: "Leer o recuperar un valor de un objeto o estructura de datos",
        example: "You can access the property using dot notation.",
      },
      {
        form: "accessed",
        partOfSpeech: "past tense",
        en: "Read or retrieved a value",
        es: "Leyo o recupero un valor",
        example: "The config file was accessed at startup.",
      },
      {
        form: "accessing",
        partOfSpeech: "gerund",
        en: "Reading or retrieving a value",
        es: "Leyendo o recuperando un valor",
        example: "Accessing a null object throws a runtime error.",
      },
    ],
    en: {
      word: "access",
      definition: "To read or retrieve a value from a variable, object property, array element, or external resource. Developers also talk about access permissions when discussing security.",
      example: "Use user.name to access the name property of the user object.",
    },
    es: {
      word: "access",
      definition: "Leer o recuperar un valor de una variable, propiedad de objeto, elemento de array o recurso externo. Los developers tambien hablan de permisos de acceso en el contexto de seguridad.",
      example: "Use user.name to access the name property of the user object.",
    },
  },
  {
    slug: "append",
    category: "code-actions",
    related: ["array", "string", "concatenate"],
    wordForms: [
      {
        form: "append",
        partOfSpeech: "verb (infinitive)",
        en: "To add an element to the end of a list or string",
        es: "Agregar un elemento al final de una lista o cadena",
        example: "Append the new item to the end of the list.",
      },
      {
        form: "appended",
        partOfSpeech: "past tense",
        en: "Added to the end",
        es: "Agrego al final",
        example: "The log entry was appended to the file.",
      },
      {
        form: "appending",
        partOfSpeech: "gerund",
        en: "Adding to the end",
        es: "Agregando al final",
        example: "Appending to a file is safer than overwriting it.",
      },
    ],
    en: {
      word: "append",
      definition: "To add an item to the end of a list, array, or string. In Python, list.append(item) adds an element. In the DOM, appendChild inserts a node at the end of a parent.",
      example: "items.push(newItem); // push appends to the end of the array in JS",
    },
    es: {
      word: "append",
      definition: "Agregar un elemento al final de una lista, array o cadena. En Python, list.append(item) agrega un elemento. En el DOM, appendChild inserta un nodo al final de un padre.",
      example: "items.push(newItem); // push appends to the end of the array in JS",
    },
  },
  {
    slug: "assign",
    category: "code-actions",
    related: ["variable", "assignment", "equals-sign"],
    wordForms: [
      {
        form: "assign",
        partOfSpeech: "verb (infinitive)",
        en: "To give a variable a value",
        es: "Dar un valor a una variable",
        example: "Assign the result to a variable so you can use it later.",
      },
      {
        form: "assigned",
        partOfSpeech: "past tense",
        en: "Gave a variable a value",
        es: "Dio un valor a una variable",
        example: "The ticket was assigned to the backend team.",
      },
      {
        form: "assigning",
        partOfSpeech: "gerund",
        en: "Giving a variable a value",
        es: "Dando un valor a una variable",
        example: "Assigning a string to a number variable causes a type error.",
      },
    ],
    en: {
      word: "assign",
      definition: "To give a value to a variable using the assignment operator =. After assigning, the variable holds that value until it is reassigned.",
      example: "let total = 0; total = calculateTotal(); // assigning the result",
    },
    es: {
      word: "assign",
      definition: "Dar un valor a una variable usando el operador de asignacion =. Tras la asignacion, la variable tiene ese valor hasta que se le reasigne otro.",
      example: "let total = 0; total = calculateTotal(); // assigning the result",
    },
  },
  {
    slug: "concatenate",
    category: "code-actions",
    related: ["string", "plus-sign", "append"],
    wordForms: [
      {
        form: "concatenate",
        partOfSpeech: "verb (infinitive)",
        en: "To join strings or arrays end to end",
        es: "Unir cadenas o arrays de extremo a extremo",
        example: "Concatenate the first and last name with a space.",
      },
      {
        form: "concatenated",
        partOfSpeech: "past tense",
        en: "Joined strings or arrays end to end",
        es: "Unio cadenas o arrays de extremo a extremo",
        example: "The two strings were concatenated into one.",
      },
      {
        form: "concatenating",
        partOfSpeech: "gerund",
        en: "Joining strings or arrays end to end",
        es: "Uniendo cadenas o arrays de extremo a extremo",
        example: "Concatenating many strings in a loop is inefficient; prefer join().",
      },
    ],
    en: {
      word: "concatenate",
      definition: "To join two or more strings or arrays end to end to produce a new one. In JavaScript use the + operator or template literals for strings, and concat() or the spread operator for arrays.",
      example: "const fullName = firstName + ' ' + lastName; // concatenating strings",
    },
    es: {
      word: "concatenate",
      definition: "Unir dos o mas cadenas o arrays de extremo a extremo para producir uno nuevo. En JavaScript usa el operador + o template literals para cadenas, y concat() o el operador spread para arrays.",
      example: "const fullName = firstName + ' ' + lastName; // concatenating strings",
    },
  },
  {
    slug: "convert",
    category: "code-actions",
    related: ["cast", "parse", "string", "type"],
    wordForms: [
      {
        form: "convert",
        partOfSpeech: "verb (infinitive)",
        en: "To change a value from one type or format to another",
        es: "Cambiar un valor de un tipo o formato a otro",
        example: "Convert the string to a number before comparing.",
      },
      {
        form: "converted",
        partOfSpeech: "past tense",
        en: "Changed a value to a different type or format",
        es: "Cambio un valor a un tipo o formato diferente",
        example: "The date was converted to ISO format before saving.",
      },
      {
        form: "converting",
        partOfSpeech: "gerund",
        en: "Changing a value to a different type or format",
        es: "Cambiando un valor a un tipo o formato diferente",
        example: "Converting between time zones is error-prone without a library.",
      },
    ],
    en: {
      word: "convert",
      definition: "To change a value from one type or format to another. Examples: converting a string to a number with parseInt(), or converting an object to JSON with JSON.stringify().",
      example: "const n = parseInt('42', 10); // converts string '42' to number 42",
    },
    es: {
      word: "convert",
      definition: "Cambiar un valor de un tipo o formato a otro. Ejemplos: convertir una cadena a numero con parseInt(), o convertir un objeto a JSON con JSON.stringify().",
      example: "const n = parseInt('42', 10); // converts string '42' to number 42",
    },
  },
  {
    slug: "declare",
    category: "code-actions",
    related: ["declaration", "variable", "function", "type-annotation"],
    wordForms: [
      {
        form: "declare",
        partOfSpeech: "verb (infinitive)",
        en: "To introduce a new name (variable, function, type) into the program",
        es: "Introducir un nuevo nombre (variable, funcion, tipo) en el programa",
        example: "Declare the variable before you use it.",
      },
      {
        form: "declared",
        partOfSpeech: "past tense",
        en: "Introduced a new name into the program",
        es: "Introdujo un nuevo nombre en el programa",
        example: "The function was declared at the top of the file.",
      },
      {
        form: "declaring",
        partOfSpeech: "gerund",
        en: "Introducing a new name into the program",
        es: "Introduciendo un nuevo nombre en el programa",
        example: "Declaring a variable inside a loop creates a new binding each iteration.",
      },
    ],
    en: {
      word: "declare",
      definition: "To introduce a new name such as a variable, function, or type into a program. Declaring reserves the name; assigning gives it a value.",
      example: "const maxItems = 100; // declares and assigns a constant",
    },
    es: {
      word: "declare",
      definition: "Introducir un nuevo nombre como una variable, funcion o tipo en un programa. Declarar reserva el nombre; asignar le da un valor.",
      example: "const maxItems = 100; // declares and assigns a constant",
    },
  },
  {
    slug: "delete",
    category: "code-actions",
    related: ["property", "object", "array"],
    wordForms: [
      {
        form: "delete",
        partOfSpeech: "verb (infinitive)",
        en: "To remove a property, element, or record",
        es: "Eliminar una propiedad, elemento o registro",
        example: "Delete the key from the object before sending the response.",
      },
      {
        form: "deleted",
        partOfSpeech: "past tense",
        en: "Removed a property, element, or record",
        es: "Elimino una propiedad, elemento o registro",
        example: "The record was deleted from the database.",
      },
      {
        form: "deleting",
        partOfSpeech: "gerund",
        en: "Removing a property, element, or record",
        es: "Eliminando una propiedad, elemento o registro",
        example: "Deleting from the middle of an array requires a splice or filter.",
      },
    ],
    en: {
      word: "delete",
      definition: "To remove a property from an object, an element from a data structure, or a record from a database. In JavaScript, the delete operator removes a property from an object.",
      example: "delete user.password; // removes the password property from the object",
    },
    es: {
      word: "delete",
      definition: "Eliminar una propiedad de un objeto, un elemento de una estructura de datos o un registro de una base de datos. En JavaScript, el operador delete elimina una propiedad de un objeto.",
      example: "delete user.password; // removes the password property from the object",
    },
  },
  {
    slug: "execute",
    category: "code-actions",
    related: ["call", "run", "process", "compiler"],
    wordForms: [
      {
        form: "execute",
        partOfSpeech: "verb (infinitive)",
        en: "To run code or a command",
        es: "Ejecutar codigo o un comando",
        example: "The server will execute the query and return the results.",
      },
      {
        form: "executed",
        partOfSpeech: "past tense",
        en: "Ran code or a command",
        es: "Ejecuto codigo o un comando",
        example: "The migration was executed successfully.",
      },
      {
        form: "executing",
        partOfSpeech: "gerund",
        en: "Running code or a command",
        es: "Ejecutando codigo o un comando",
        example: "Executing multiple queries in parallel improves performance.",
      },
    ],
    en: {
      word: "execute",
      definition: "To run a piece of code, script, query, or command. Developers say 'execute' when they want to be precise about code running, as opposed to just calling a function.",
      example: "The database driver executes the SQL query and returns a result set.",
    },
    es: {
      word: "execute",
      definition: "Ejecutar un fragmento de codigo, script, consulta o comando. Los developers dicen 'execute' cuando quieren ser precisos sobre la ejecucion de codigo, en contraposicion a simplemente llamar a una funcion.",
      example: "The database driver executes the SQL query and returns a result set.",
    },
  },
  {
    slug: "extend",
    category: "code-actions",
    related: ["extends", "class", "inheritance", "interface"],
    wordForms: [
      {
        form: "extend",
        partOfSpeech: "verb (infinitive)",
        en: "To add functionality to an existing class or interface",
        es: "Agregar funcionalidad a una clase o interfaz existente",
        example: "Extend the base class to add new behavior.",
      },
      {
        form: "extended",
        partOfSpeech: "past tense",
        en: "Added functionality to an existing class or interface",
        es: "Agrego funcionalidad a una clase o interfaz existente",
        example: "The Admin class extended User to inherit all base functionality.",
      },
      {
        form: "extending",
        partOfSpeech: "gerund",
        en: "Adding functionality to an existing class or interface",
        es: "Agregando funcionalidad a una clase o interfaz existente",
        example: "Extending an interface is a common way to add fields in TypeScript.",
      },
    ],
    en: {
      word: "extend",
      definition: "To create a new class or interface that inherits from an existing one, gaining all its members and adding new ones. In TypeScript both classes and interfaces can be extended.",
      example: "class AdminUser extends User { isAdmin = true; }",
    },
    es: {
      word: "extend",
      definition: "Crear una nueva clase o interfaz que hereda de una existente, obteniendo todos sus miembros y agregando nuevos. En TypeScript tanto las clases como las interfaces pueden extenderse.",
      example: "class AdminUser extends User { isAdmin = true; }",
    },
  },
  {
    slug: "fetch",
    category: "code-actions",
    related: ["request", "response", "async", "await", "endpoint"],
    wordForms: [
      {
        form: "fetch",
        partOfSpeech: "verb (infinitive)",
        en: "To retrieve data from a server or external source",
        es: "Recuperar datos de un servidor o fuente externa",
        example: "Fetch the user data from the API before rendering the page.",
      },
      {
        form: "fetched",
        partOfSpeech: "past tense",
        en: "Retrieved data from a server",
        es: "Recupero datos de un servidor",
        example: "The posts were fetched on the server side.",
      },
      {
        form: "fetching",
        partOfSpeech: "gerund",
        en: "Retrieving data from a server",
        es: "Recuperando datos de un servidor",
        example: "Fetching data on every render is inefficient; use caching.",
      },
    ],
    en: {
      word: "fetch",
      definition: "To retrieve data from a server or API. In JavaScript, the built-in fetch() function sends HTTP requests and returns a Promise. Developers also use 'fetch' as a general verb for any data retrieval.",
      example: "const res = await fetch('/api/users'); const data = await res.json();",
    },
    es: {
      word: "fetch",
      definition: "Recuperar datos de un servidor o API. En JavaScript, la funcion incorporada fetch() envia peticiones HTTP y devuelve una Promise. Los developers tambien usan 'fetch' como verbo general para cualquier recuperacion de datos.",
      example: "const res = await fetch('/api/users'); const data = await res.json();",
    },
  },
  {
    slug: "initialize",
    category: "code-actions",
    related: ["declaration", "assignment", "default-value", "constructor"],
    wordForms: [
      {
        form: "initialize",
        partOfSpeech: "verb (infinitive)",
        en: "To set a variable or object to its starting value",
        es: "Establecer una variable u objeto en su valor inicial",
        example: "Initialize the counter to zero before the loop.",
      },
      {
        form: "initialized",
        partOfSpeech: "past tense",
        en: "Set to a starting value",
        es: "Establecio en un valor inicial",
        example: "The database connection was initialized at startup.",
      },
      {
        form: "initializing",
        partOfSpeech: "gerund",
        en: "Setting to a starting value",
        es: "Estableciendo en un valor inicial",
        example: "Initializing the state inside the constructor is a common pattern.",
      },
    ],
    en: {
      word: "initialize",
      definition: "To set a variable, object, or system to its starting state or value. Initialization happens once, before the variable or object is used.",
      example: "let count = 0; // initializing count to zero",
    },
    es: {
      word: "initialize",
      definition: "Establecer una variable, objeto o sistema en su estado o valor inicial. La inicializacion ocurre una vez, antes de que la variable u objeto se use.",
      example: "let count = 0; // initializing count to zero",
    },
  },
  {
    slug: "instantiate",
    category: "code-actions",
    related: ["new", "class", "instance", "constructor"],
    wordForms: [
      {
        form: "instantiate",
        partOfSpeech: "verb (infinitive)",
        en: "To create an instance of a class",
        es: "Crear una instancia de una clase",
        example: "Instantiate the service before calling its methods.",
      },
      {
        form: "instantiated",
        partOfSpeech: "past tense",
        en: "Created an instance of a class",
        es: "Creo una instancia de una clase",
        example: "The controller was instantiated once per request.",
      },
      {
        form: "instantiating",
        partOfSpeech: "gerund",
        en: "Creating an instance of a class",
        es: "Creando una instancia de una clase",
        example: "Instantiating too many objects in a loop can cause memory pressure.",
      },
    ],
    en: {
      word: "instantiate",
      definition: "To create a specific object from a class using the new keyword. Each instance has its own copy of the instance properties defined in the class.",
      example: "const srv = new UserService(); // instantiating UserService",
    },
    es: {
      word: "instantiate",
      definition: "Crear un objeto especifico a partir de una clase usando la palabra clave new. Cada instancia tiene su propia copia de las propiedades de instancia definidas en la clase.",
      example: "const srv = new UserService(); // instantiating UserService",
    },
  },
  {
    slug: "iterate",
    category: "code-actions",
    related: ["loop", "for", "array", "iteration"],
    wordForms: [
      {
        form: "iterate",
        partOfSpeech: "verb (infinitive)",
        en: "To go through each element of a collection one by one",
        es: "Recorrer cada elemento de una coleccion uno por uno",
        example: "Iterate over the list to find matching items.",
      },
      {
        form: "iterated",
        partOfSpeech: "past tense",
        en: "Went through each element one by one",
        es: "Recorrio cada elemento uno por uno",
        example: "The function iterated over all rows in the table.",
      },
      {
        form: "iterating",
        partOfSpeech: "gerund",
        en: "Going through each element one by one",
        es: "Recorriendo cada elemento uno por uno",
        example: "Iterating over large arrays can be slow; consider using indexes.",
      },
    ],
    en: {
      word: "iterate",
      definition: "To go through each element in a collection (array, list, map, etc.) one at a time, typically using a for loop or a method like forEach.",
      example: "users.forEach(user => sendEmail(user)); // iterates over the users array",
    },
    es: {
      word: "iterate",
      definition: "Recorrer cada elemento de una coleccion (array, lista, mapa, etc.) de uno en uno, tipicamente usando un bucle for o un metodo como forEach.",
      example: "users.forEach(user => sendEmail(user)); // iterates over the users array",
    },
  },
  {
    slug: "parse",
    category: "code-actions",
    related: ["serialize", "string", "json", "convert"],
    wordForms: [
      {
        form: "parse",
        partOfSpeech: "verb (infinitive)",
        en: "To analyze and convert a string or data into a structured format",
        es: "Analizar y convertir una cadena o dato en un formato estructurado",
        example: "Parse the JSON response before accessing its fields.",
      },
      {
        form: "parsed",
        partOfSpeech: "past tense",
        en: "Analyzed and converted to a structured format",
        es: "Analizo y convirtio a un formato estructurado",
        example: "The request body was parsed as JSON automatically.",
      },
      {
        form: "parsing",
        partOfSpeech: "gerund",
        en: "Analyzing and converting to a structured format",
        es: "Analizando y convirtiendo a un formato estructurado",
        example: "Parsing CSV files line by line is memory-efficient.",
      },
    ],
    en: {
      word: "parse",
      definition: "To read a string or byte stream and convert it into a data structure the program can work with. Common examples: JSON.parse() converts a JSON string to an object; parseInt() converts a string to a number.",
      example: "const config = JSON.parse(rawString); // parses JSON text into an object",
    },
    es: {
      word: "parse",
      definition: "Leer una cadena o flujo de bytes y convertirlo en una estructura de datos con la que el programa pueda trabajar. Ejemplos comunes: JSON.parse() convierte una cadena JSON en un objeto; parseInt() convierte una cadena en un numero.",
      example: "const config = JSON.parse(rawString); // parses JSON text into an object",
    },
  },
  {
    slug: "render",
    category: "code-actions",
    related: ["component", "dom", "html", "state"],
    wordForms: [
      {
        form: "render",
        partOfSpeech: "verb (infinitive)",
        en: "To generate and display UI from code or a template",
        es: "Generar y mostrar interfaz de usuario a partir de codigo o una plantilla",
        example: "React will render the component when its state changes.",
      },
      {
        form: "rendered",
        partOfSpeech: "past tense",
        en: "Generated and displayed UI",
        es: "Genero y mostro la interfaz de usuario",
        example: "The page was rendered on the server and sent as HTML.",
      },
      {
        form: "rendering",
        partOfSpeech: "gerund",
        en: "Generating and displaying UI",
        es: "Generando y mostrando la interfaz de usuario",
        example: "Rendering large lists without virtualization causes performance issues.",
      },
    ],
    en: {
      word: "render",
      definition: "To generate the visual output of a component or page from code. In React, a component renders JSX. On the server, rendering produces HTML that is sent to the browser.",
      example: "React re-renders a component whenever its props or state change.",
    },
    es: {
      word: "render",
      definition: "Generar la salida visual de un componente o pagina a partir de codigo. En React, un componente renderiza JSX. En el servidor, renderizar produce HTML que se envia al navegador.",
      example: "React re-renders a component whenever its props or state change.",
    },
  },
  {
    slug: "serialize",
    category: "code-actions",
    related: ["parse", "json", "string", "convert"],
    wordForms: [
      {
        form: "serialize",
        partOfSpeech: "verb (infinitive)",
        en: "To convert an object into a format that can be stored or transmitted",
        es: "Convertir un objeto en un formato que pueda almacenarse o transmitirse",
        example: "Serialize the response object before sending it over the network.",
      },
      {
        form: "serialized",
        partOfSpeech: "past tense",
        en: "Converted to a storable or transmittable format",
        es: "Convirtio a un formato almacenable o transmisible",
        example: "The session data was serialized and stored in a cookie.",
      },
      {
        form: "serializing",
        partOfSpeech: "gerund",
        en: "Converting to a storable or transmittable format",
        es: "Convirtiendo a un formato almacenable o transmisible",
        example: "Serializing circular references causes JSON.stringify() to throw.",
      },
    ],
    en: {
      word: "serialize",
      definition: "To convert an in-memory data structure (object, list, etc.) into a format that can be stored or sent over a network, such as JSON or XML. The reverse operation is parsing or deserializing.",
      example: "JSON.stringify(data) serializes the object to a JSON string.",
    },
    es: {
      word: "serialize",
      definition: "Convertir una estructura de datos en memoria (objeto, lista, etc.) a un formato que pueda almacenarse o enviarse por red, como JSON o XML. La operacion inversa es parsear o deserializar.",
      example: "JSON.stringify(data) serializes the object to a JSON string.",
    },
  },
  {
    slug: "sort",
    category: "code-actions",
    related: ["array", "sorting", "iterate"],
    wordForms: [
      {
        form: "sort",
        partOfSpeech: "verb (infinitive)",
        en: "To arrange elements in a defined order",
        es: "Ordenar elementos en un orden definido",
        example: "Sort the results alphabetically before displaying them.",
      },
      {
        form: "sorted",
        partOfSpeech: "past tense",
        en: "Arranged in a defined order",
        es: "Ordeno en un orden definido",
        example: "The array was sorted in descending order.",
      },
      {
        form: "sorting",
        partOfSpeech: "gerund",
        en: "Arranging elements in a defined order",
        es: "Ordenando elementos en un orden definido",
        example: "Sorting on the server is more efficient than sorting in the browser.",
      },
    ],
    en: {
      word: "sort",
      definition: "To arrange elements of an array or list in a specific order (ascending, descending, or custom). In JavaScript, array.sort() sorts in place and accepts an optional comparator function.",
      example: "items.sort((a, b) => a.name.localeCompare(b.name)); // sorts alphabetically",
    },
    es: {
      word: "sort",
      definition: "Ordenar elementos de un array o lista en un orden especifico (ascendente, descendente o personalizado). En JavaScript, array.sort() ordena en el lugar y acepta una funcion comparadora opcional.",
      example: "items.sort((a, b) => a.name.localeCompare(b.name)); // sorts alphabetically",
    },
  },
  {
    slug: "store",
    category: "code-actions",
    related: ["variable", "database", "cache", "state"],
    wordForms: [
      {
        form: "store",
        partOfSpeech: "verb (infinitive)",
        en: "To save a value in memory, a variable, or a database",
        es: "Guardar un valor en memoria, una variable o una base de datos",
        example: "Store the token in localStorage so it persists across sessions.",
      },
      {
        form: "stored",
        partOfSpeech: "past tense",
        en: "Saved a value",
        es: "Guardo un valor",
        example: "The hashed password was stored in the database.",
      },
      {
        form: "storing",
        partOfSpeech: "gerund",
        en: "Saving a value",
        es: "Guardando un valor",
        example: "Storing sensitive data in plain text is a security risk.",
      },
    ],
    en: {
      word: "store",
      definition: "To save data in a variable, data structure, file, database, or cache so it can be retrieved later.",
      example: "const cache = new Map(); cache.set(key, value); // stores the value",
    },
    es: {
      word: "store",
      definition: "Guardar datos en una variable, estructura de datos, archivo, base de datos o cache para poder recuperarlos despues.",
      example: "const cache = new Map(); cache.set(key, value); // stores the value",
    },
  },
  {
    slug: "stringify",
    category: "code-actions",
    related: ["serialize", "json", "string", "parse"],
    wordForms: [
      {
        form: "stringify",
        partOfSpeech: "verb (infinitive)",
        en: "To convert a value to its string representation",
        es: "Convertir un valor a su representacion como cadena",
        example: "Stringify the object before sending it in the request body.",
      },
      {
        form: "stringified",
        partOfSpeech: "past tense",
        en: "Converted to a string",
        es: "Convirtio a una cadena",
        example: "The config was stringified and written to a file.",
      },
      {
        form: "stringifying",
        partOfSpeech: "gerund",
        en: "Converting to a string",
        es: "Convirtiendo a una cadena",
        example: "Stringifying a circular object throws an error in JSON.stringify().",
      },
    ],
    en: {
      word: "stringify",
      definition: "To convert a value to its string representation. JSON.stringify() is the most common example: it converts a JavaScript object into a JSON-formatted string.",
      example: "const body = JSON.stringify({ name: 'Alice' }); // result: '{\"name\":\"Alice\"}'",
    },
    es: {
      word: "stringify",
      definition: "Convertir un valor a su representacion como cadena. JSON.stringify() es el ejemplo mas comun: convierte un objeto JavaScript en una cadena con formato JSON.",
      example: "const body = JSON.stringify({ name: 'Alice' }); // result: '{\"name\":\"Alice\"}'",
    },
  },
  {
    slug: "traverse",
    category: "code-actions",
    related: ["tree", "graph", "iterate", "recursion"],
    wordForms: [
      {
        form: "traverse",
        partOfSpeech: "verb (infinitive)",
        en: "To visit every node of a tree or graph",
        es: "Visitar cada nodo de un arbol o grafo",
        example: "Traverse the DOM tree to find all matching elements.",
      },
      {
        form: "traversed",
        partOfSpeech: "past tense",
        en: "Visited every node",
        es: "Visito cada nodo",
        example: "The algorithm traversed the graph in depth-first order.",
      },
      {
        form: "traversing",
        partOfSpeech: "gerund",
        en: "Visiting every node",
        es: "Visitando cada nodo",
        example: "Traversing a deeply nested object is a common interview problem.",
      },
    ],
    en: {
      word: "traverse",
      definition: "To visit each node in a tree or graph data structure. Common traversal strategies include depth-first search (DFS) and breadth-first search (BFS).",
      example: "Traverse the AST to find all function declarations in the source file.",
    },
    es: {
      word: "traverse",
      definition: "Visitar cada nodo en una estructura de datos de arbol o grafo. Las estrategias de recorrido comunes incluyen busqueda en profundidad (DFS) y busqueda en amplitud (BFS).",
      example: "Traverse the AST to find all function declarations in the source file.",
    },
  },
  {
    slug: "validate",
    category: "code-actions",
    related: ["validation", "error", "input", "schema"],
    wordForms: [
      {
        form: "validate",
        partOfSpeech: "verb (infinitive)",
        en: "To check that data meets the expected rules or format",
        es: "Comprobar que los datos cumplen las reglas o formato esperado",
        example: "Validate the email address before submitting the form.",
      },
      {
        form: "validated",
        partOfSpeech: "past tense",
        en: "Checked that data met the expected rules",
        es: "Comprobo que los datos cumplian las reglas esperadas",
        example: "The input was validated on both client and server.",
      },
      {
        form: "validating",
        partOfSpeech: "gerund",
        en: "Checking that data meets the expected rules",
        es: "Comprobando que los datos cumplen las reglas esperadas",
        example: "Validating on the server is required even if you validate on the client.",
      },
    ],
    en: {
      word: "validate",
      definition: "To check that a value, input, or data structure meets the expected format and constraints. Validation happens on both the client (for UX) and the server (for security).",
      example: "if (!email.includes('@')) { throw new Error('Invalid email'); }",
    },
    es: {
      word: "validate",
      definition: "Comprobar que un valor, entrada o estructura de datos cumple el formato y las restricciones esperadas. La validacion ocurre tanto en el cliente (para UX) como en el servidor (para seguridad).",
      example: "if (!email.includes('@')) { throw new Error('Invalid email'); }",
    },
  },
  // ── data structures ──────────────────────────────────────────────────────
  {
    slug: "deque",
    category: "data-structures",
    related: ["queue", "stack", "array", "linked-list"],
    en: {
      word: "deque",
      definition: "Short for double-ended queue. A data structure that allows inserting and removing elements from both the front and the back in O(1) time. Combines the behaviors of a stack and a queue.",
      example: "Use a deque to implement a sliding-window algorithm where you add to one end and remove from the other.",
    },
    es: {
      word: "deque",
      definition: "Abreviatura de double-ended queue (cola de doble extremo). Una estructura de datos que permite insertar y eliminar elementos tanto por el frente como por el final en tiempo O(1). Combina los comportamientos de una pila y una cola.",
      example: "Use a deque to implement a sliding-window algorithm where you add to one end and remove from the other.",
    },
  },
  {
    slug: "vector",
    category: "data-structures",
    related: ["array", "list", "stack", "dynamic-array"],
    en: {
      word: "vector",
      definition: "A dynamic array that can grow and shrink automatically. In C++ std::vector is the standard resizable array; in Java it is a thread-safe alternative to ArrayList. In most contexts, vector and dynamic array are synonyms.",
      example: "std::vector<int> scores; scores.push_back(95); // grows automatically",
    },
    es: {
      word: "vector",
      definition: "Un array dinamico que puede crecer y reducirse automaticamente. En C++ std::vector es el array redimensionable estandar; en Java es una alternativa thread-safe a ArrayList. En la mayoria de contextos, vector y array dinamico son sinonimos.",
      example: "std::vector<int> scores; scores.push_back(95); // grows automatically",
    },
  },
  {
    slug: "hash-map",
    category: "data-structures",
    related: ["hash-table", "dictionary", "hash", "map", "hash-set"],
    en: {
      word: "hash map",
      definition: "A data structure that maps keys to values using a hash function for O(1) average lookup. HashMap is the class name in Java; other languages call the same concept a dictionary, map, or associative array.",
      example: "HashMap<String, Integer> wordCount = new HashMap<>(); // Java hash map",
    },
    es: {
      word: "hash map",
      definition: "Una estructura de datos que asocia claves a valores usando una funcion hash para busquedas O(1) en promedio. HashMap es el nombre de la clase en Java; otros lenguajes llaman al mismo concepto diccionario, mapa o array asociativo.",
      example: "HashMap<String, Integer> wordCount = new HashMap<>(); // Java hash map",
    },
  },
  {
    slug: "hash-table",
    category: "data-structures",
    related: ["hash-map", "hash", "dictionary", "hash-set", "array"],
    en: {
      word: "hash table",
      definition: "The underlying data structure that implements hash maps and hash sets. It uses a hash function to compute an index into an array of buckets. Collisions are handled with chaining (linked lists) or open addressing.",
      example: "The hash table resizes when the load factor exceeds 0.75 to maintain O(1) performance.",
    },
    es: {
      word: "hash table",
      definition: "La estructura de datos subyacente que implementa los hash maps y hash sets. Usa una funcion hash para calcular un indice en un array de cubetas. Las colisiones se manejan con encadenamiento (listas enlazadas) o direccionamiento abierto.",
      example: "The hash table resizes when the load factor exceeds 0.75 to maintain O(1) performance.",
    },
  },
  {
    slug: "hash-set",
    category: "data-structures",
    related: ["set", "hash-table", "hash-map", "hash"],
    en: {
      word: "hash set",
      definition: "A set implementation backed by a hash table, providing O(1) average time for add, remove, and contains operations. Elements must be hashable. HashSet is the class name in Java; Python's built-in set uses the same principle.",
      example: "HashSet<String> seen = new HashSet<>(); if (seen.contains(id)) { /* duplicate */ }",
    },
    es: {
      word: "hash set",
      definition: "Una implementacion de set respaldada por una tabla hash, que proporciona tiempo O(1) promedio para las operaciones de agregar, eliminar y comprobar pertenencia. Los elementos deben ser hasheables. HashSet es el nombre de la clase en Java; el set integrado de Python usa el mismo principio.",
      example: "HashSet<String> seen = new HashSet<>(); if (seen.contains(id)) { /* duplicate */ }",
    },
  },
  {
    slug: "binary-tree",
    category: "data-structures",
    related: ["tree", "node", "binary-search-tree", "heap", "recursion"],
    en: {
      word: "binary tree",
      definition: "A tree data structure where each node has at most two children, called left and right. Binary trees are the basis for binary search trees, heaps, and many parsing algorithms.",
      example: "A balanced binary tree with n nodes has height O(log n), enabling fast operations.",
    },
    es: {
      word: "binary tree",
      definition: "Una estructura de datos en arbol donde cada nodo tiene como maximo dos hijos, llamados izquierdo y derecho. Los arboles binarios son la base de los arboles de busqueda binaria, los heaps y muchos algoritmos de analisis.",
      example: "A balanced binary tree with n nodes has height O(log n), enabling fast operations.",
    },
  },
  {
    slug: "binary-search-tree",
    category: "data-structures",
    related: ["binary-tree", "tree", "node", "binary-search", "avl-tree"],
    en: {
      word: "binary search tree",
      definition: "A binary tree where each node's left subtree contains only values smaller than the node and the right subtree contains only larger values. This property enables O(log n) search, insert, and delete in a balanced tree.",
      example: "Insert 5, 3, 7 into a BST: 3 goes left of 5, 7 goes right — searching for 7 takes two steps.",
    },
    es: {
      word: "binary search tree",
      definition: "Un arbol binario donde el subarbol izquierdo de cada nodo contiene solo valores menores que el nodo y el subarbol derecho solo valores mayores. Esta propiedad permite busqueda, insercion y eliminacion en O(log n) en un arbol balanceado.",
      example: "Insert 5, 3, 7 into a BST: 3 goes left of 5, 7 goes right — searching for 7 takes two steps.",
    },
  },
  {
    slug: "avl-tree",
    category: "data-structures",
    related: ["binary-search-tree", "red-black-tree", "tree", "node", "recursion"],
    en: {
      word: "AVL tree",
      definition: "A self-balancing binary search tree where the heights of the two child subtrees of any node differ by at most one. Named after inventors Adelson-Velsky and Landis. Guarantees O(log n) operations by rebalancing via rotations after insertions and deletions.",
      example: "An AVL tree rebalances itself after each insert to keep height O(log n).",
    },
    es: {
      word: "AVL tree",
      definition: "Un arbol de busqueda binaria autobalanceado donde las alturas de los dos subarboles hijos de cualquier nodo difieren en como maximo uno. Nombrado en honor a sus inventores Adelson-Velsky y Landis. Garantiza operaciones O(log n) rebalanceandose mediante rotaciones tras inserciones y eliminaciones.",
      example: "An AVL tree rebalances itself after each insert to keep height O(log n).",
    },
  },
  {
    slug: "red-black-tree",
    category: "data-structures",
    related: ["avl-tree", "binary-search-tree", "tree", "node"],
    en: {
      word: "red-black tree",
      definition: "A self-balancing binary search tree where each node carries an extra bit (red or black) used to enforce balance rules. Guarantees O(log n) worst-case for search, insert, and delete. Used internally by Java's TreeMap and C++'s std::map.",
      example: "Java's TreeMap uses a red-black tree to keep keys sorted with O(log n) operations.",
    },
    es: {
      word: "red-black tree",
      definition: "Un arbol de busqueda binaria autobalanceado donde cada nodo lleva un bit extra (rojo o negro) usado para aplicar reglas de balance. Garantiza O(log n) en el peor caso para busqueda, insercion y eliminacion. Se usa internamente en el TreeMap de Java y en std::map de C++.",
      example: "Java's TreeMap uses a red-black tree to keep keys sorted with O(log n) operations.",
    },
  },
  {
    slug: "b-tree",
    category: "data-structures",
    related: ["tree", "binary-search-tree", "node", "index", "database"],
    en: {
      word: "B-tree",
      definition: "A self-balancing search tree designed for systems that read and write large blocks of data (like disks). Each node can have many children, keeping the tree shallow. Database indexes and file systems widely use B-trees and their variant B+ trees.",
      example: "PostgreSQL uses B-tree indexes by default because they support range queries efficiently.",
    },
    es: {
      word: "B-tree",
      definition: "Un arbol de busqueda autobalanceado disenado para sistemas que leen y escriben grandes bloques de datos (como discos). Cada nodo puede tener muchos hijos, manteniendo el arbol poco profundo. Los indices de bases de datos y los sistemas de archivos usan ampliamente los B-trees y su variante B+ tree.",
      example: "PostgreSQL uses B-tree indexes by default because they support range queries efficiently.",
    },
  },
  {
    slug: "trie",
    category: "data-structures",
    related: ["tree", "node", "string", "binary-search-tree", "hash-map"],
    en: {
      word: "trie",
      definition: "A tree data structure used for storing strings where each edge represents a character. Also called a prefix tree. Enables O(m) lookup where m is the word length, regardless of how many strings are stored. Used in autocomplete, spell checkers, and IP routing.",
      example: "An autocomplete feature uses a trie to find all words that start with the typed prefix.",
    },
    es: {
      word: "trie",
      definition: "Una estructura de datos en arbol usada para almacenar strings donde cada arista representa un caracter. Tambien llamado arbol de prefijos. Permite busquedas O(m) donde m es la longitud de la palabra, independientemente de cuantos strings esten almacenados. Se usa en autocompletado, correctores ortograficos y enrutamiento IP.",
      example: "An autocomplete feature uses a trie to find all words that start with the typed prefix.",
    },
  },
  {
    slug: "edge",
    category: "data-structures",
    related: ["graph", "vertex", "node", "directed-graph", "weighted-graph"],
    en: {
      word: "edge",
      definition: "A connection between two vertices in a graph. Edges can be directed (one-way) or undirected (two-way), and can carry a weight (cost). In a road map graph, an edge represents a road between two cities.",
      example: "The graph has an edge from node A to node B with weight 5 — meaning traveling A to B costs 5.",
    },
    es: {
      word: "edge",
      definition: "Una conexion entre dos vertices en un grafo. Las aristas pueden ser dirigidas (en un sentido) o no dirigidas (en ambos sentidos), y pueden llevar un peso (coste). En un grafo de mapa de carreteras, una arista representa una carretera entre dos ciudades.",
      example: "The graph has an edge from node A to node B with weight 5 — meaning traveling A to B costs 5.",
    },
  },
  {
    slug: "vertex",
    category: "data-structures",
    related: ["graph", "edge", "node", "directed-graph", "weighted-graph"],
    en: {
      word: "vertex",
      definition: "A fundamental unit of a graph, also called a node. Vertices represent entities (cities, users, web pages) and edges represent relationships between them. The plural is vertices.",
      example: "Each user in a social network is a vertex; each friendship is an edge.",
    },
    es: {
      word: "vertex",
      definition: "La unidad fundamental de un grafo, tambien llamada nodo. Los vertices representan entidades (ciudades, usuarios, paginas web) y las aristas representan relaciones entre ellos. El plural es vertices.",
      example: "Each user in a social network is a vertex; each friendship is an edge.",
    },
  },
  {
    slug: "directed-graph",
    category: "data-structures",
    related: ["graph", "edge", "vertex", "weighted-graph", "tree"],
    en: {
      word: "directed graph",
      definition: "A graph where each edge has a direction, going from one vertex to another but not necessarily back. Also called a digraph. Used to model one-way relationships like web links, task dependencies, and Twitter follows.",
      example: "A task dependency graph is directed: task B depends on A, but A does not depend on B.",
    },
    es: {
      word: "directed graph",
      definition: "Un grafo donde cada arista tiene una direccion, yendo de un vertice a otro pero no necesariamente de vuelta. Tambien llamado digrafo. Se usa para modelar relaciones unidireccionales como enlaces web, dependencias de tareas y seguimientos en Twitter.",
      example: "A task dependency graph is directed: task B depends on A, but A does not depend on B.",
    },
  },
  {
    slug: "weighted-graph",
    category: "data-structures",
    related: ["graph", "edge", "directed-graph", "vertex", "algorithm"],
    en: {
      word: "weighted graph",
      definition: "A graph where each edge carries a numeric weight representing a cost, distance, or capacity. Shortest-path algorithms like Dijkstra's operate on weighted graphs to find the minimum-cost route between vertices.",
      example: "A flight-route graph is weighted: each edge carries the distance in kilometers between airports.",
    },
    es: {
      word: "weighted graph",
      definition: "Un grafo donde cada arista lleva un peso numerico que representa un coste, distancia o capacidad. Los algoritmos de camino mas corto como el de Dijkstra operan sobre grafos ponderados para encontrar la ruta de minimo coste entre vertices.",
      example: "A flight-route graph is weighted: each edge carries the distance in kilometers between airports.",
    },
  },
  {
    slug: "priority-queue",
    category: "data-structures",
    related: ["queue", "heap", "sorting", "algorithm"],
    en: {
      word: "priority queue",
      definition: "A queue where each element has a priority and the element with the highest (or lowest) priority is always dequeued first, regardless of insertion order. Usually implemented with a heap. Used in Dijkstra's algorithm, task schedulers, and event simulation.",
      example: "A priority queue processes the highest-priority support ticket first, not the oldest one.",
    },
    es: {
      word: "priority queue",
      definition: "Una cola donde cada elemento tiene una prioridad y el elemento con mayor (o menor) prioridad siempre se extrae primero, independientemente del orden de insercion. Normalmente se implementa con un heap. Se usa en el algoritmo de Dijkstra, planificadores de tareas y simulacion de eventos.",
      example: "A priority queue processes the highest-priority support ticket first, not the oldest one.",
    },
  },
  {
    slug: "bloom-filter",
    category: "data-structures",
    related: ["hash-table", "hash", "set", "hash-set"],
    en: {
      word: "bloom filter",
      definition: "A space-efficient probabilistic data structure that tests whether an element is a member of a set. It can return false positives (saying an item is present when it is not) but never false negatives. Used in databases, caches, and spam filters to avoid expensive lookups.",
      example: "Chrome uses a bloom filter to quickly check if a URL might be malicious before doing a full lookup.",
    },
    es: {
      word: "bloom filter",
      definition: "Una estructura de datos probabilistica y eficiente en espacio que comprueba si un elemento pertenece a un conjunto. Puede devolver falsos positivos (decir que un elemento esta presente cuando no lo esta) pero nunca falsos negativos. Se usa en bases de datos, cachés y filtros de spam para evitar consultas costosas.",
      example: "Chrome uses a bloom filter to quickly check if a URL might be malicious before doing a full lookup.",
    },
  },
  {
    slug: "circular-buffer",
    category: "data-structures",
    related: ["queue", "array", "deque", "buffer"],
    en: {
      word: "circular buffer",
      definition: "A fixed-size buffer that wraps around when it reaches the end, overwriting the oldest data. Also called a ring buffer. Commonly used in audio processing, logging, and producer-consumer scenarios where you always want the most recent N items.",
      example: "A circular buffer of size 1024 keeps the last 1024 log entries without allocating more memory.",
    },
    es: {
      word: "circular buffer",
      definition: "Un buffer de tamano fijo que se reinicia cuando llega al final, sobreescribiendo los datos mas antiguos. Tambien llamado ring buffer. Se usa comunmente en procesamiento de audio, logging y escenarios productor-consumidor donde siempre se quieren los N elementos mas recientes.",
      example: "A circular buffer of size 1024 keeps the last 1024 log entries without allocating more memory.",
    },
  },
  {
    slug: "sparse-matrix",
    category: "data-structures",
    related: ["array", "hash-map", "graph", "algorithm"],
    en: {
      word: "sparse matrix",
      definition: "A matrix in which most elements are zero. Storing it as a full 2D array wastes memory, so sparse matrices are stored using compact formats (like a list of (row, col, value) triples) that only record non-zero entries. Common in machine learning, graph algorithms, and scientific computing.",
      example: "A 1 million by 1 million adjacency matrix for a sparse graph is stored as a sparse matrix to avoid 1 TB of RAM.",
    },
    es: {
      word: "sparse matrix",
      definition: "Una matriz en la que la mayoria de los elementos son cero. Almacenarla como un array 2D completo desperdicia memoria, por lo que las matrices dispersas se almacenan usando formatos compactos (como una lista de triples (fila, columna, valor)) que solo registran las entradas no nulas. Es comun en machine learning, algoritmos de grafos y computacion cientifica.",
      example: "A 1 million by 1 million adjacency matrix for a sparse graph is stored as a sparse matrix to avoid 1 TB of RAM.",
    },
  },
  // ── algorithms ────────────────────────────────────────────────────────────
  {
    slug: "binary-search",
    category: "algorithms",
    related: ["searching", "array", "binary-search-tree", "sorting", "iteration"],
    en: {
      word: "binary search",
      definition: "An algorithm that finds a target value in a sorted array by repeatedly halving the search range. Each step eliminates half the remaining elements, giving O(log n) time complexity. The array must be sorted for binary search to work.",
      example: "Binary search on a sorted array of 1 million items takes at most 20 comparisons.",
    },
    es: {
      word: "binary search",
      definition: "Un algoritmo que encuentra un valor objetivo en un array ordenado dividiendo repetidamente el rango de busqueda a la mitad. Cada paso elimina la mitad de los elementos restantes, dando una complejidad temporal O(log n). El array debe estar ordenado para que la busqueda binaria funcione.",
      example: "Binary search on a sorted array of 1 million items takes at most 20 comparisons.",
    },
  },
  {
    slug: "breadth-first-search",
    category: "algorithms",
    related: ["depth-first-search", "graph", "tree", "queue", "traversal"],
    en: {
      word: "breadth-first search",
      definition: "A graph traversal algorithm that explores all neighbors of a node before moving to the next level. Uses a queue to track the next nodes to visit. BFS finds the shortest path in an unweighted graph and is used in social network friend suggestions.",
      example: "BFS on a tree visits all nodes level by level: root first, then its children, then grandchildren.",
    },
    es: {
      word: "breadth-first search",
      definition: "Un algoritmo de recorrido de grafos que explora todos los vecinos de un nodo antes de pasar al siguiente nivel. Usa una cola para rastrear los proximos nodos a visitar. BFS encuentra el camino mas corto en un grafo no ponderado y se usa en sugerencias de amigos en redes sociales.",
      example: "BFS on a tree visits all nodes level by level: root first, then its children, then grandchildren.",
    },
  },
  {
    slug: "depth-first-search",
    category: "algorithms",
    related: ["breadth-first-search", "graph", "tree", "stack", "recursion", "traversal"],
    en: {
      word: "depth-first search",
      definition: "A graph traversal algorithm that explores as far as possible along a branch before backtracking. Can be implemented recursively or with an explicit stack. DFS is used for topological sorting, cycle detection, and maze solving.",
      example: "DFS on a file system visits every file in a directory before moving to the next sibling directory.",
    },
    es: {
      word: "depth-first search",
      definition: "Un algoritmo de recorrido de grafos que explora todo lo posible a lo largo de una rama antes de retroceder. Puede implementarse recursivamente o con una pila explicita. DFS se usa para ordenamiento topologico, deteccion de ciclos y resolucion de laberintos.",
      example: "DFS on a file system visits every file in a directory before moving to the next sibling directory.",
    },
  },
  {
    slug: "divide-and-conquer",
    category: "algorithms",
    related: ["recursion", "merge-sort", "quicksort", "binary-search", "algorithm"],
    en: {
      word: "divide and conquer",
      definition: "An algorithm design strategy that breaks a problem into smaller subproblems of the same type, solves them recursively, and combines the results. Merge sort and quicksort are classic examples. The approach often yields O(n log n) or O(log n) time complexity.",
      example: "Merge sort divides the array in half, sorts each half, then merges them — a classic divide and conquer approach.",
    },
    es: {
      word: "divide and conquer",
      definition: "Una estrategia de diseno de algoritmos que divide un problema en subproblemas mas pequenos del mismo tipo, los resuelve recursivamente y combina los resultados. Merge sort y quicksort son ejemplos clasicos. El enfoque suele dar complejidades temporales O(n log n) u O(log n).",
      example: "Merge sort divides the array in half, sorts each half, then merges them — a classic divide and conquer approach.",
    },
  },
  {
    slug: "dynamic-programming",
    category: "algorithms",
    related: ["recursion", "algorithm", "divide-and-conquer", "iteration"],
    en: {
      word: "dynamic programming",
      definition: "An optimization technique that solves problems by breaking them into overlapping subproblems and storing each subproblem's result to avoid redundant computation. Two approaches: top-down (memoization) and bottom-up (tabulation). Common in shortest-path, knapsack, and sequence-alignment problems.",
      example: "Computing Fibonacci with DP stores each result: fib(n) = fib(n-1) + fib(n-2), computed only once.",
    },
    es: {
      word: "dynamic programming",
      definition: "Una tecnica de optimizacion que resuelve problemas dividiendolos en subproblemas solapados y almacenando el resultado de cada subproblema para evitar computos redundantes. Dos enfoques: top-down (memoizacion) y bottom-up (tabulacion). Comun en problemas de camino mas corto, mochila y alineamiento de secuencias.",
      example: "Computing Fibonacci with DP stores each result: fib(n) = fib(n-1) + fib(n-2), computed only once.",
    },
  },
  {
    slug: "greedy-algorithm",
    category: "algorithms",
    related: ["algorithm", "dynamic-programming", "sorting", "graph"],
    en: {
      word: "greedy algorithm",
      definition: "An algorithm that makes the locally optimal choice at each step with the hope of finding a global optimum. Greedy algorithms are simple and fast but do not always produce the best solution. Examples include Dijkstra's shortest path and Huffman encoding.",
      example: "A greedy coin-change algorithm always picks the largest coin: for 36 cents it picks 25, then 10, then 1.",
    },
    es: {
      word: "greedy algorithm",
      definition: "Un algoritmo que toma la decision localmente optima en cada paso esperando encontrar un optimo global. Los algoritmos greedy son simples y rapidos pero no siempre producen la mejor solucion. Ejemplos: el camino mas corto de Dijkstra y la codificacion de Huffman.",
      example: "A greedy coin-change algorithm always picks the largest coin: for 36 cents it picks 25, then 10, then 1.",
    },
  },
  {
    slug: "merge-sort",
    category: "algorithms",
    related: ["quicksort", "sorting", "divide-and-conquer", "recursion", "array"],
    en: {
      word: "merge sort",
      definition: "A stable, comparison-based sorting algorithm that uses divide and conquer. It splits the array in half recursively until each piece has one element, then merges the sorted pieces. Always O(n log n) in best, average, and worst case, but requires O(n) extra memory.",
      example: "Merge sort on [3, 1, 2]: split into [3] and [1, 2], sort each, merge into [1, 2, 3].",
    },
    es: {
      word: "merge sort",
      definition: "Un algoritmo de ordenamiento estable y basado en comparaciones que usa divide y venceras. Divide el array a la mitad recursivamente hasta que cada pieza tiene un elemento, luego fusiona las piezas ordenadas. Siempre O(n log n) en el mejor, promedio y peor caso, pero requiere O(n) de memoria extra.",
      example: "Merge sort on [3, 1, 2]: split into [3] and [1, 2], sort each, merge into [1, 2, 3].",
    },
  },
  {
    slug: "quicksort",
    category: "algorithms",
    related: ["merge-sort", "sorting", "divide-and-conquer", "recursion", "array"],
    en: {
      word: "quicksort",
      definition: "A fast, in-place sorting algorithm that selects a pivot element and partitions the array into elements smaller and larger than the pivot, then sorts each partition recursively. Average O(n log n), worst case O(n²) with a bad pivot. Used in most standard library sort implementations.",
      example: "Quicksort with pivot 5 on [3, 8, 1, 5, 2]: partition into [3, 1, 2] and [8], then sort each.",
    },
    es: {
      word: "quicksort",
      definition: "Un algoritmo de ordenamiento rapido e in-place que selecciona un elemento pivot y particiona el array en elementos menores y mayores que el pivot, luego ordena cada particion recursivamente. Promedio O(n log n), peor caso O(n²) con un pivot malo. Usado en la mayoria de implementaciones de sort de librerias estandar.",
      example: "Quicksort with pivot 5 on [3, 8, 1, 5, 2]: partition into [3, 1, 2] and [8], then sort each.",
    },
  },
  {
    slug: "traversal",
    category: "algorithms",
    related: ["tree", "graph", "depth-first-search", "breadth-first-search", "recursion", "iteration"],
    en: {
      word: "traversal",
      definition: "The process of visiting every node or element in a data structure in a systematic order. Common tree traversals are in-order, pre-order, and post-order. Graph traversals include BFS and DFS. Traversal is often used to search, transform, or print every element.",
      example: "In-order traversal of a BST visits nodes in ascending order: left, root, right.",
    },
    es: {
      word: "traversal",
      definition: "El proceso de visitar cada nodo o elemento de una estructura de datos en un orden sistematico. Los recorridos de arboles comunes son en-orden, pre-orden y post-orden. Los recorridos de grafos incluyen BFS y DFS. El traversal se usa frecuentemente para buscar, transformar o imprimir cada elemento.",
      example: "In-order traversal of a BST visits nodes in ascending order: left, root, right.",
    },
  },
  // ── quality ───────────────────────────────────────────────────────────────
  {
    slug: "availability",
    category: "quality",
    related: ["reliability", "fault-tolerance", "redundancy", "uptime", "replication"],
    en: {
      word: "availability",
      definition: "The percentage of time a system is operational and accessible. Measured as uptime: 99.9% availability allows about 8.7 hours of downtime per year. High availability requires redundancy, load balancing, and failover mechanisms.",
      example: "Our SLA guarantees 99.9% availability — no more than 8.7 hours of downtime per year.",
    },
    es: {
      word: "availability",
      definition: "El porcentaje de tiempo que un sistema esta operativo y accesible. Se mide como tiempo de actividad: una disponibilidad del 99,9% permite unas 8,7 horas de inactividad al ano. La alta disponibilidad requiere redundancia, balanceo de carga y mecanismos de failover.",
      example: "Our SLA guarantees 99.9% availability — no more than 8.7 hours of downtime per year.",
    },
  },
  {
    slug: "compatibility",
    category: "quality",
    related: ["portability", "interoperability", "extensibility", "api"],
    en: {
      word: "compatibility",
      definition: "The ability of software to work correctly with other systems, libraries, browsers, or older versions. Backward compatibility means existing code still works after an update; forward compatibility means new code works in older environments.",
      example: "Check browser compatibility before shipping — the feature uses a CSS property that IE does not support.",
    },
    es: {
      word: "compatibility",
      definition: "La capacidad del software de funcionar correctamente con otros sistemas, librerias, navegadores o versiones anteriores. La compatibilidad hacia atras significa que el codigo existente sigue funcionando tras una actualizacion; la compatibilidad hacia adelante significa que el nuevo codigo funciona en entornos mas antiguos.",
      example: "Check browser compatibility before shipping — the feature uses a CSS property that IE does not support.",
    },
  },
  {
    slug: "complexity",
    category: "quality",
    related: ["simplicity", "maintainability", "refactor", "readability"],
    en: {
      word: "complexity",
      definition: "The degree of difficulty in understanding or changing a system. High complexity slows development and increases bugs. Measured formally through cyclomatic complexity (number of independent code paths) or cognitive complexity (how hard code is to read).",
      example: "This function has cyclomatic complexity of 15 — break it into smaller pieces.",
    },
    es: {
      word: "complexity",
      definition: "El grado de dificultad para entender o cambiar un sistema. La alta complejidad ralentiza el desarrollo y aumenta los errores. Se mide formalmente mediante la complejidad ciclomatica (numero de caminos de codigo independientes) o la complejidad cognitiva (lo dificil que es leer el codigo).",
      example: "This function has cyclomatic complexity of 15 — break it into smaller pieces.",
    },
  },
  {
    slug: "consistency",
    category: "quality",
    related: ["reliability", "correctness", "durability", "eventual-consistency"],
    en: {
      word: "consistency",
      definition: "The property of a system behaving the same way given the same inputs. In databases (ACID), consistency means data remains valid after any transaction. In APIs, consistency means endpoints follow the same naming and structure conventions.",
      example: "All API endpoints follow the same naming convention — consistency makes the API easier to learn.",
    },
    es: {
      word: "consistency",
      definition: "La propiedad de un sistema de comportarse igual ante las mismas entradas. En bases de datos (ACID), la consistencia significa que los datos permanecen validos tras cualquier transaccion. En APIs, la consistencia significa que los endpoints siguen las mismas convenciones de nombres y estructura.",
      example: "All API endpoints follow the same naming convention — consistency makes the API easier to learn.",
    },
  },
  {
    slug: "correctness",
    category: "quality",
    related: ["testing", "reliability", "validation", "verification"],
    en: {
      word: "correctness",
      definition: "The degree to which software behaves according to its specification. A correct program does what it is supposed to do for all valid inputs. Verified through tests, proofs, and formal methods.",
      example: "Before shipping, we verified correctness by running the algorithm against 10,000 known test cases.",
    },
    es: {
      word: "correctness",
      definition: "El grado en que el software se comporta segun su especificacion. Un programa correcto hace lo que debe hacer para todas las entradas validas. Se verifica mediante pruebas, demostraciones y metodos formales.",
      example: "Before shipping, we verified correctness by running the algorithm against 10,000 known test cases.",
    },
  },
  {
    slug: "durability",
    category: "quality",
    related: ["reliability", "consistency", "replication", "database"],
    en: {
      word: "durability",
      definition: "In databases (ACID), durability guarantees that a committed transaction persists even if the system crashes. More broadly, durability describes how long a system or its data survives failures, power loss, or time.",
      example: "Durability in PostgreSQL means a committed transaction survives a power failure — data is written to disk.",
    },
    es: {
      word: "durability",
      definition: "En bases de datos (ACID), la durabilidad garantiza que una transaccion confirmada persiste incluso si el sistema falla. De forma mas amplia, la durabilidad describe cuanto tiempo sobrevive un sistema o sus datos ante fallos, cortes de luz o el paso del tiempo.",
      example: "Durability in PostgreSQL means a committed transaction survives a power failure — data is written to disk.",
    },
  },
  {
    slug: "efficiency",
    category: "quality",
    related: ["performance", "optimization", "complexity", "throughput"],
    en: {
      word: "efficiency",
      definition: "The ability to accomplish a task using minimal resources — time, memory, CPU, or network bandwidth. An efficient algorithm produces the correct result faster or with less memory than a less efficient one.",
      example: "The new algorithm is more efficient — it completes in O(n log n) instead of O(n²).",
    },
    es: {
      word: "efficiency",
      definition: "La capacidad de realizar una tarea usando el minimo de recursos: tiempo, memoria, CPU o ancho de banda. Un algoritmo eficiente produce el resultado correcto mas rapido o con menos memoria que uno menos eficiente.",
      example: "The new algorithm is more efficient — it completes in O(n log n) instead of O(n²).",
    },
  },
  {
    slug: "extensibility",
    category: "quality",
    related: ["modularity", "flexibility", "design-pattern", "coupling"],
    en: {
      word: "extensibility",
      definition: "How easily new features or capabilities can be added to a system without modifying existing code. Achieved through abstractions, interfaces, and principles like open/closed: open for extension, closed for modification.",
      example: "The plugin architecture gives high extensibility — you can add new export formats without touching the core.",
    },
    es: {
      word: "extensibility",
      definition: "Con que facilidad se pueden agregar nuevas funcionalidades o capacidades a un sistema sin modificar el codigo existente. Se consigue mediante abstracciones, interfaces y principios como el de abierto/cerrado: abierto para la extension, cerrado para la modificacion.",
      example: "The plugin architecture gives high extensibility — you can add new export formats without touching the core.",
    },
  },
  {
    slug: "fault-tolerance",
    category: "quality",
    related: ["reliability", "availability", "redundancy", "resilience", "failover"],
    en: {
      word: "fault tolerance",
      definition: "The ability of a system to continue operating correctly even when some components fail. Achieved through redundancy, retries, circuit breakers, and graceful degradation. A fault-tolerant system fails safely rather than crashing entirely.",
      example: "The distributed database is fault-tolerant — it continues serving requests even if one node goes down.",
    },
    es: {
      word: "fault tolerance",
      definition: "La capacidad de un sistema para seguir funcionando correctamente aunque algunos componentes fallen. Se consigue mediante redundancia, reintentos, circuit breakers y degradacion gradual. Un sistema tolerante a fallos falla de forma segura en lugar de caerse por completo.",
      example: "The distributed database is fault-tolerant — it continues serving requests even if one node goes down.",
    },
  },
  {
    slug: "flexibility",
    category: "quality",
    related: ["extensibility", "configurability", "adaptability", "modularity"],
    en: {
      word: "flexibility",
      definition: "How easily a system can be adapted to different requirements or environments without major rework. Flexibility includes both runtime configuration (changing behavior without code changes) and design-time extensibility.",
      example: "The flexible configuration system lets teams switch between cloud providers by changing environment variables.",
    },
    es: {
      word: "flexibility",
      definition: "Con que facilidad puede adaptarse un sistema a distintos requisitos o entornos sin grandes reelaboraciones. La flexibilidad incluye la configuracion en tiempo de ejecucion (cambiar el comportamiento sin cambiar codigo) y la extensibilidad en tiempo de diseno.",
      example: "The flexible configuration system lets teams switch between cloud providers by changing environment variables.",
    },
  },
  {
    slug: "maintainability",
    category: "quality",
    related: ["readability", "testability", "modularity", "technical-debt", "complexity"],
    en: {
      word: "maintainability",
      definition: "How easily software can be understood, modified, and extended to fix bugs, add features, or adapt to changes. High maintainability requires readable code, clear structure, good documentation, and comprehensive tests.",
      example: "High test coverage improves maintainability — developers can refactor with confidence that they have not broken anything.",
    },
    es: {
      word: "maintainability",
      definition: "Con que facilidad puede entenderse, modificarse y ampliarse el software para corregir errores, agregar funcionalidades o adaptarse a cambios. La alta mantenibilidad requiere codigo legible, estructura clara, buena documentacion y tests completos.",
      example: "High test coverage improves maintainability — developers can refactor with confidence that they have not broken anything.",
    },
  },
  {
    slug: "modularity",
    category: "quality",
    related: ["coupling", "cohesion", "separation-of-concerns", "reusability", "extensibility"],
    en: {
      word: "modularity",
      definition: "The degree to which a system is composed of separate, self-contained modules that can be developed, tested, and deployed independently. Reduces coupling and increases reusability and flexibility.",
      example: "The modular architecture lets the team replace the payment provider without touching the order system.",
    },
    es: {
      word: "modularity",
      definition: "El grado en que un sistema esta compuesto por modulos separados e independientes que pueden desarrollarse, probarse y desplegarse de forma independiente. Reduce el acoplamiento y aumenta la reutilizabilidad y la flexibilidad.",
      example: "The modular architecture lets the team replace the payment provider without touching the order system.",
    },
  },
  {
    slug: "observability",
    category: "quality",
    related: ["logging", "traceability", "monitoring", "performance", "debugging"],
    en: {
      word: "observability",
      definition: "The ability to understand the internal state of a system from its external outputs — logs, metrics, and traces. A highly observable system makes it easy to diagnose production problems without deploying new code.",
      example: "Good observability means you can answer 'what is happening right now?' by looking at dashboards and logs.",
    },
    es: {
      word: "observability",
      definition: "La capacidad de entender el estado interno de un sistema a partir de sus salidas externas: logs, metricas y trazas. Un sistema con alta observabilidad facilita el diagnostico de problemas en produccion sin necesidad de desplegar nuevo codigo.",
      example: "Good observability means you can answer 'what is happening right now?' by looking at dashboards and logs.",
    },
  },
  {
    slug: "performance",
    category: "quality",
    related: ["efficiency", "scalability", "throughput", "latency", "optimization"],
    en: {
      word: "performance",
      definition: "How fast and efficiently a system responds to requests under expected and peak load. Measured through response time, throughput, CPU usage, and memory consumption. Poor performance is often discovered through profiling and load testing.",
      example: "We profiled the endpoint and found a slow query that was degrading performance under load.",
    },
    es: {
      word: "performance",
      definition: "La rapidez y eficiencia con que un sistema responde a peticiones bajo carga normal y maxima. Se mide mediante tiempo de respuesta, throughput, uso de CPU y consumo de memoria. El rendimiento deficiente suele detectarse mediante profiling y pruebas de carga.",
      example: "We profiled the endpoint and found a slow query that was degrading performance under load.",
    },
  },
  {
    slug: "portability",
    category: "quality",
    related: ["compatibility", "interoperability", "docker", "environment"],
    en: {
      word: "portability",
      definition: "The ease with which software can run on different platforms, operating systems, or environments with minimal changes. High portability means the same code works on macOS, Linux, and Windows without modification.",
      example: "Docker improves portability — the same container image runs identically in development and production.",
    },
    es: {
      word: "portability",
      definition: "La facilidad con que el software puede ejecutarse en diferentes plataformas, sistemas operativos o entornos con cambios minimos. Alta portabilidad significa que el mismo codigo funciona en macOS, Linux y Windows sin modificaciones.",
      example: "Docker improves portability — the same container image runs identically in development and production.",
    },
  },
  {
    slug: "readability",
    category: "quality",
    related: ["maintainability", "complexity", "documentation", "simplicity"],
    en: {
      word: "readability",
      definition: "How easily a human can understand code. Readable code uses clear names, consistent formatting, and logical structure. Often considered more important than cleverness — code is read far more often than it is written.",
      example: "Choose readability over brevity — future maintainers will thank you.",
    },
    es: {
      word: "readability",
      definition: "Con que facilidad puede entender un ser humano el codigo. El codigo legible usa nombres claros, formato consistente y estructura logica. A menudo se considera mas importante que la astucia: el codigo se lee mucho mas de lo que se escribe.",
      example: "Choose readability over brevity — future maintainers will thank you.",
    },
  },
  {
    slug: "reliability",
    category: "quality",
    related: ["availability", "fault-tolerance", "correctness", "stability", "resilience"],
    en: {
      word: "reliability",
      definition: "The ability of a system to perform its required functions without failure over a specified period. Reliability focuses on correct behavior over time, not just uptime. A reliable system does the right thing, consistently.",
      example: "The payment service has high reliability — it has not lost a transaction in two years of production use.",
    },
    es: {
      word: "reliability",
      definition: "La capacidad de un sistema de realizar sus funciones requeridas sin fallos durante un periodo especificado. La fiabilidad se centra en el comportamiento correcto a lo largo del tiempo, no solo en el tiempo de actividad. Un sistema fiable hace lo correcto de forma consistente.",
      example: "The payment service has high reliability — it has not lost a transaction in two years of production use.",
    },
  },
  {
    slug: "reusability",
    category: "quality",
    related: ["modularity", "dry", "abstraction", "coupling", "design-pattern"],
    en: {
      word: "reusability",
      definition: "The degree to which code, components, or modules can be used in multiple places or applications without modification. Increases with clear abstractions, loose coupling, and well-defined interfaces.",
      example: "The auth library has high reusability — it powers five different internal products.",
    },
    es: {
      word: "reusability",
      definition: "El grado en que el codigo, los componentes o los modulos pueden usarse en multiples lugares o aplicaciones sin modificacion. Aumenta con abstracciones claras, acoplamiento debil e interfaces bien definidas.",
      example: "The auth library has high reusability — it powers five different internal products.",
    },
  },
  {
    slug: "robustness",
    category: "quality",
    related: ["fault-tolerance", "reliability", "error", "validation", "resilience"],
    en: {
      word: "robustness",
      definition: "The ability of a system to handle errors, unexpected inputs, and edge cases gracefully without crashing. A robust system fails safely and gives meaningful error messages rather than silently producing wrong results.",
      example: "The API is robust — it validates all inputs and returns helpful errors instead of crashing on bad data.",
    },
    es: {
      word: "robustness",
      definition: "La capacidad de un sistema de manejar errores, entradas inesperadas y casos extremos de forma elegante sin bloquearse. Un sistema robusto falla de forma segura y proporciona mensajes de error significativos en lugar de producir resultados incorrectos en silencio.",
      example: "The API is robust — it validates all inputs and returns helpful errors instead of crashing on bad data.",
    },
  },
  {
    slug: "scalability",
    category: "quality",
    related: ["performance", "availability", "modularity", "load-balancer", "replication"],
    wordForms: [
      {
        form: "scalable",
        partOfSpeech: "adjective",
        en: "Able to handle increased load by adding resources",
        es: "Capaz de manejar mayor carga agregando recursos",
        example: "The stateless design is scalable — just add more instances.",
      },
    ],
    en: {
      word: "scalability",
      definition: "The ability of a system to handle increasing load by adding resources. Horizontal scalability means adding more servers; vertical scalability means upgrading existing hardware. Scalability is a key architectural goal for growing products.",
      example: "The stateless API enables horizontal scalability — add more instances behind the load balancer as traffic grows.",
    },
    es: {
      word: "scalability",
      definition: "La capacidad de un sistema de manejar una carga creciente agregando recursos. La escalabilidad horizontal significa agregar mas servidores; la escalabilidad vertical significa mejorar el hardware existente. La escalabilidad es un objetivo arquitectonico clave para los productos en crecimiento.",
      example: "The stateless API enables horizontal scalability — add more instances behind the load balancer as traffic grows.",
    },
  },
  {
    slug: "security",
    category: "quality",
    related: ["authentication", "authorization", "encryption", "vulnerability", "access-control"],
    en: {
      word: "security",
      definition: "The protection of a system from unauthorized access, data breaches, and malicious attacks. Involves authentication, authorization, encryption, input validation, dependency patching, and following secure coding practices.",
      example: "Security is a non-negotiable requirement — all API endpoints require authentication and all data is encrypted in transit.",
    },
    es: {
      word: "security",
      definition: "La proteccion de un sistema frente a accesos no autorizados, brechas de datos y ataques maliciosos. Implica autenticacion, autorizacion, cifrado, validacion de entradas, actualizacion de dependencias y seguir practicas de codigo seguro.",
      example: "Security is a non-negotiable requirement — all API endpoints require authentication and all data is encrypted in transit.",
    },
  },
  {
    slug: "simplicity",
    category: "quality",
    related: ["complexity", "readability", "kiss", "maintainability"],
    en: {
      word: "simplicity",
      definition: "The quality of being easy to understand and use, with no unnecessary complexity. Expressed in principles like KISS (Keep It Simple). Simple systems are easier to build, test, debug, and hand off to other developers.",
      example: "Prefer the simple two-line solution over the clever one-liner — simplicity wins in the long run.",
    },
    es: {
      word: "simplicity",
      definition: "La cualidad de ser facil de entender y usar, sin complejidad innecesaria. Se expresa en principios como KISS (Keep It Simple). Los sistemas simples son mas faciles de construir, probar, depurar y transferir a otros desarrolladores.",
      example: "Prefer the simple two-line solution over the clever one-liner — simplicity wins in the long run.",
    },
  },
  {
    slug: "stability",
    category: "quality",
    related: ["reliability", "robustness", "consistency", "availability"],
    en: {
      word: "stability",
      definition: "How consistently a system behaves over time without unexpected crashes, regressions, or behavior changes. A stable system is predictable: the same inputs always produce the same outputs, and new releases do not break existing functionality.",
      example: "The library has high stability — the public API has not changed across three major versions.",
    },
    es: {
      word: "stability",
      definition: "Con que consistencia se comporta un sistema a lo largo del tiempo sin caidas inesperadas, regresiones ni cambios de comportamiento. Un sistema estable es predecible: las mismas entradas siempre producen las mismas salidas, y las nuevas versiones no rompen la funcionalidad existente.",
      example: "The library has high stability — the public API has not changed across three major versions.",
    },
  },
  {
    slug: "sustainability",
    category: "quality",
    related: ["maintainability", "technical-debt", "readability", "complexity"],
    en: {
      word: "sustainability",
      definition: "The ability of a system or development process to continue long-term without accumulating so much technical debt that progress stalls. Sustainable software practices include realistic deadlines, regular refactoring, and good documentation.",
      example: "The team adopted a sustainable pace — regular refactoring keeps technical debt low and the codebase healthy.",
    },
    es: {
      word: "sustainability",
      definition: "La capacidad de un sistema o proceso de desarrollo de continuar a largo plazo sin acumular tanta deuda tecnica que el progreso se detenga. Las practicas de software sostenible incluyen plazos realistas, refactorizacion regular y buena documentacion.",
      example: "The team adopted a sustainable pace — regular refactoring keeps technical debt low and the codebase healthy.",
    },
  },
  {
    slug: "testability",
    category: "quality",
    related: ["maintainability", "dependency-injection", "modularity", "coupling", "coverage"],
    en: {
      word: "testability",
      definition: "How easily software can be verified through automated tests. High testability usually means small, focused functions with clear inputs and outputs and minimal hidden dependencies. Dependency injection and loose coupling greatly improve testability.",
      example: "Dependency injection improves testability — you can swap real services for mocks in unit tests.",
    },
    es: {
      word: "testability",
      definition: "Con que facilidad puede verificarse el software mediante pruebas automatizadas. Alta testeabilidad suele significar funciones pequenas y enfocadas con entradas y salidas claras y dependencias ocultas minimas. La inyeccion de dependencias y el acoplamiento debil mejoran enormemente la testeabilidad.",
      example: "Dependency injection improves testability — you can swap real services for mocks in unit tests.",
    },
  },
  {
    slug: "traceability",
    category: "quality",
    related: ["observability", "logging", "audit", "debugging"],
    en: {
      word: "traceability",
      definition: "The ability to track how requirements connect to code, tests, and deployments — and to follow a request through every service it touches at runtime. Distributed tracing tools like Jaeger and OpenTelemetry provide request-level traceability.",
      example: "With distributed tracing, we have full traceability — we can see every service call a user request triggered.",
    },
    es: {
      word: "traceability",
      definition: "La capacidad de rastrear como los requisitos se conectan con el codigo, las pruebas y los despliegues, y de seguir una peticion por cada servicio que toca en tiempo de ejecucion. Las herramientas de trazabilidad distribuida como Jaeger y OpenTelemetry proporcionan trazabilidad a nivel de peticion.",
      example: "With distributed tracing, we have full traceability — we can see every service call a user request triggered.",
    },
  },
  {
    slug: "usability",
    category: "quality",
    related: ["accessibility", "simplicity", "readability", "intuitive"],
    en: {
      word: "usability",
      definition: "How easily and intuitively people can use a product to accomplish their goals. Good usability requires clear affordances, helpful error messages, consistent layout, and minimal friction. Evaluated through user research and usability testing.",
      example: "Usability testing showed users were confused by the two-step form — we simplified it to a single step.",
    },
    es: {
      word: "usability",
      definition: "Con que facilidad e intuicion pueden usar las personas un producto para lograr sus objetivos. La buena usabilidad requiere senales claras, mensajes de error utiles, un diseno consistente y la minima friccion posible. Se evalua mediante investigacion de usuarios y pruebas de usabilidad.",
      example: "Usability testing showed users were confused by the two-step form — we simplified it to a single step.",
    },
  },
  {
    slug: "accessibility",
    category: "quality",
    related: ["usability", "html", "dom", "frontend", "css"],
    en: {
      word: "accessibility",
      definition: "The degree to which a product can be used by people with disabilities — visual, motor, and cognitive. Implemented through semantic HTML, ARIA attributes, keyboard navigation, and sufficient color contrast. Often abbreviated as a11y.",
      example: "Screen readers need semantic HTML to work — accessibility requires proper heading structure and alt text on images.",
    },
    es: {
      word: "accessibility",
      definition: "El grado en que un producto puede ser usado por personas con discapacidad: visual, motora o cognitiva. Se implementa mediante HTML semantico, atributos ARIA, navegacion por teclado y contraste de color suficiente. A menudo se abrevia como a11y.",
      example: "Screen readers need semantic HTML to work — accessibility requires proper heading structure and alt text on images.",
    },
  },
  {
    slug: "adaptability",
    category: "quality",
    related: ["flexibility", "extensibility", "configurability", "maintainability"],
    en: {
      word: "adaptability",
      definition: "The ability of a system to adjust to changes in requirements, environment, or load without major rework. An adaptable system handles both predictable and unexpected changes gracefully, often through configuration and well-defined extension points.",
      example: "The adaptable configuration system lets us switch payment providers by changing a single environment variable.",
    },
    es: {
      word: "adaptability",
      definition: "La capacidad de un sistema de ajustarse a cambios en los requisitos, el entorno o la carga sin grandes reelaboraciones. Un sistema adaptable maneja de forma elegante tanto los cambios predecibles como los inesperados, a menudo mediante configuracion y puntos de extension bien definidos.",
      example: "The adaptable configuration system lets us switch payment providers by changing a single environment variable.",
    },
  },
  {
    slug: "auditability",
    category: "quality",
    related: ["traceability", "logging", "security", "compliance"],
    en: {
      word: "auditability",
      definition: "The ability to trace and verify every action taken within a system, usually for compliance, security, or debugging. Requires complete, tamper-evident logs that record who did what and when. Essential in financial, healthcare, and government software.",
      example: "The financial app requires full auditability — every record change is logged with the user ID and timestamp.",
    },
    es: {
      word: "auditability",
      definition: "La capacidad de rastrear y verificar cada accion realizada dentro de un sistema, normalmente para cumplimiento normativo, seguridad o depuracion. Requiere logs completos e inviolables que registren quien hizo que y cuando. Es esencial en software financiero, sanitario y gubernamental.",
      example: "The financial app requires full auditability — every record change is logged with the user ID and timestamp.",
    },
  },
  {
    slug: "composability",
    category: "quality",
    related: ["modularity", "reusability", "composition", "coupling"],
    en: {
      word: "composability",
      definition: "The ability to combine simple, well-defined components into more complex systems. High composability means components have clear interfaces and can be chained together like building blocks without unexpected side effects.",
      example: "Unix pipes are composable — you can chain ls, grep, and sort without modifying any of them.",
    },
    es: {
      word: "composability",
      definition: "La capacidad de combinar componentes simples y bien definidos para formar sistemas mas complejos. Alta componibilidad significa que los componentes tienen interfaces claras y pueden encadenarse como bloques de construccion sin efectos secundarios inesperados.",
      example: "Unix pipes are composable — you can chain ls, grep, and sort without modifying any of them.",
    },
  },
  {
    slug: "configurability",
    category: "quality",
    related: ["flexibility", "feature-flag", "environment", "adaptability"],
    en: {
      word: "configurability",
      definition: "The degree to which a system's behavior can be changed without modifying code — through settings, feature flags, or environment variables. High configurability allows the same codebase to serve different environments and use cases.",
      example: "Feature flags give high configurability — behavior can be toggled per user without a deployment.",
    },
    es: {
      word: "configurability",
      definition: "El grado en que el comportamiento de un sistema puede cambiarse sin modificar el codigo, mediante ajustes, feature flags o variables de entorno. Alta configurabilidad permite que la misma base de codigo sirva a diferentes entornos y casos de uso.",
      example: "Feature flags give high configurability — behavior can be toggled per user without a deployment.",
    },
  },
  {
    slug: "interoperability",
    category: "quality",
    related: ["compatibility", "api", "protocol", "rest", "json"],
    en: {
      word: "interoperability",
      definition: "The ability of different systems, services, or components to exchange and use information correctly. Achieved through standard protocols (REST, gRPC), data formats (JSON, XML), and open standards. Critical in microservice and third-party integration work.",
      example: "The REST API and JSON format ensure interoperability with any client, regardless of programming language.",
    },
    es: {
      word: "interoperability",
      definition: "La capacidad de diferentes sistemas, servicios o componentes de intercambiar y usar informacion correctamente. Se consigue mediante protocolos estandar (REST, gRPC), formatos de datos (JSON, XML) y estandares abiertos. Es fundamental en el trabajo con microservicios e integraciones de terceros.",
      example: "The REST API and JSON format ensure interoperability with any client, regardless of programming language.",
    },
  },
  // ── engineering practices ─────────────────────────────────────────────────
  {
    slug: "code-duplication",
    category: "engineering",
    related: ["dry", "refactor", "maintainability", "code-smell"],
    en: {
      word: "code duplication",
      definition: "The presence of identical or nearly identical code in multiple places, also called copy-paste code. Duplication makes maintenance harder because a bug fix must be applied in every copy. Eliminated by extracting shared logic into reusable functions or modules.",
      example: "Extract the validation logic into a shared helper — removing code duplication means fixing a bug once fixes it everywhere.",
    },
    es: {
      word: "code duplication",
      definition: "La presencia de codigo identico o casi identico en multiples lugares, tambien llamado codigo copiado y pegado. La duplicacion hace que el mantenimiento sea mas dificil porque una correccion de error debe aplicarse en cada copia. Se elimina extrayendo la logica compartida en funciones o modulos reutilizables.",
      example: "Extract the validation logic into a shared helper — removing code duplication means fixing a bug once fixes it everywhere.",
    },
  },
  {
    slug: "code-smell",
    category: "engineering",
    related: ["refactor", "maintainability", "complexity", "code-duplication"],
    en: {
      word: "code smell",
      definition: "A surface indicator in source code that suggests a deeper problem. Common smells include long functions, too many parameters, deeply nested conditions, and duplicate code. Code smells do not always mean a bug exists, but they signal poor design that should be addressed.",
      example: "A function with 10 parameters is a code smell — it probably has too many responsibilities.",
    },
    es: {
      word: "code smell",
      definition: "Un indicador superficial en el codigo fuente que sugiere un problema mas profundo. Los olores de codigo comunes incluyen funciones largas, demasiados parametros, condiciones muy anidadas y codigo duplicado. Los code smells no siempre indican un error, pero senalan un diseno deficiente que debe corregirse.",
      example: "A function with 10 parameters is a code smell — it probably has too many responsibilities.",
    },
  },
  {
    slug: "coupling",
    category: "engineering",
    related: ["cohesion", "loose-coupling", "modularity", "dependency", "separation-of-concerns"],
    en: {
      word: "coupling",
      definition: "The degree to which one module depends on another. High coupling makes code hard to change because modifying one module can break others. The goal is loose coupling: modules that interact through stable interfaces and know little about each other's internals.",
      example: "Direct database calls in the UI layer create high coupling — introduce a service layer to decouple them.",
    },
    es: {
      word: "coupling",
      definition: "El grado en que un modulo depende de otro. El alto acoplamiento hace que el codigo sea dificil de cambiar porque modificar un modulo puede romper otros. El objetivo es el acoplamiento debil: modulos que interactuan a traves de interfaces estables y saben poco sobre los internos de los demas.",
      example: "Direct database calls in the UI layer create high coupling — introduce a service layer to decouple them.",
    },
  },
  {
    slug: "cohesion",
    category: "engineering",
    related: ["coupling", "single-responsibility", "modularity", "separation-of-concerns"],
    en: {
      word: "cohesion",
      definition: "The degree to which the elements inside a module belong together and serve a single purpose. A highly cohesive module does one thing well. Low cohesion — mixing unrelated responsibilities — makes code hard to understand, test, and reuse.",
      example: "A class that handles both email sending and PDF generation has low cohesion — split it into two focused classes.",
    },
    es: {
      word: "cohesion",
      definition: "El grado en que los elementos dentro de un modulo pertenecen juntos y sirven a un unico proposito. Un modulo con alta cohesion hace una cosa bien. La baja cohesion, mezclar responsabilidades no relacionadas, hace que el codigo sea dificil de entender, probar y reutilizar.",
      example: "A class that handles both email sending and PDF generation has low cohesion — split it into two focused classes.",
    },
  },
  {
    slug: "composition",
    category: "engineering",
    related: ["composability", "inheritance", "oop", "design-pattern", "coupling"],
    en: {
      word: "composition",
      definition: "A design principle where complex behavior is built by combining simpler components, rather than through inheritance. 'Favor composition over inheritance' is a widely cited guideline from the Gang of Four design patterns book.",
      example: "Instead of extending a base class, compose the object from smaller, focused components that can be swapped independently.",
    },
    es: {
      word: "composition",
      definition: "Un principio de diseno donde el comportamiento complejo se construye combinando componentes mas simples, en lugar de mediante herencia. 'Preferir la composicion sobre la herencia' es una directriz ampliamente citada del libro de patrones de diseno de la Banda de los Cuatro.",
      example: "Instead of extending a base class, compose the object from smaller, focused components that can be swapped independently.",
    },
  },
  {
    slug: "convention",
    category: "engineering",
    related: ["consistency", "readability", "documentation", "dry"],
    en: {
      word: "convention",
      definition: "An agreed-upon rule or style followed consistently across a codebase or team. Conventions cover naming (camelCase vs snake_case), file structure, commit message format, and more. Following conventions reduces cognitive load and eases onboarding.",
      example: "By convention, React components are named in PascalCase — Button, not button or button-component.",
    },
    es: {
      word: "convention",
      definition: "Una regla o estilo acordado que se sigue de forma consistente en una base de codigo o equipo. Las convenciones cubren la nomenclatura (camelCase vs snake_case), la estructura de archivos, el formato de los mensajes de commit y mas. Seguir convenciones reduce la carga cognitiva y facilita la incorporacion de nuevos miembros.",
      example: "By convention, React components are named in PascalCase — Button, not button or button-component.",
    },
  },
  {
    slug: "dependency-injection",
    category: "engineering",
    related: ["inversion-of-control", "coupling", "testability", "design-pattern", "loose-coupling"],
    en: {
      word: "dependency injection",
      definition: "A design pattern where an object receives its dependencies from outside rather than creating them internally. Makes code more testable and loosely coupled by separating object construction from object use. Often abbreviated DI.",
      example: "The service receives the database client via dependency injection — in tests, pass a mock client instead.",
    },
    es: {
      word: "dependency injection",
      definition: "Un patron de diseno donde un objeto recibe sus dependencias desde el exterior en lugar de crearlas internamente. Hace que el codigo sea mas testeable y con menor acoplamiento al separar la construccion del objeto de su uso. A menudo abreviado como DI.",
      example: "The service receives the database client via dependency injection — in tests, pass a mock client instead.",
    },
  },
  {
    slug: "design-pattern",
    category: "engineering",
    related: ["solid", "coupling", "reusability", "composition", "inheritance"],
    en: {
      word: "design pattern",
      definition: "A reusable solution to a commonly occurring problem in software design. Patterns are templates — not finished code — that describe a proven structure to adapt to your context. The most influential collection is the Gang of Four book: Singleton, Factory, Observer, Strategy, and more.",
      example: "Use the Observer pattern to notify multiple subscribers when a user's status changes — no coupling between publisher and subscribers.",
    },
    es: {
      word: "design pattern",
      definition: "Una solucion reutilizable a un problema que se repite frecuentemente en el diseno de software. Los patrones son plantillas, no codigo terminado, que describen una estructura probada para adaptar a tu contexto. La coleccion mas influyente es el libro de la Banda de los Cuatro: Singleton, Factory, Observer, Strategy y mas.",
      example: "Use the Observer pattern to notify multiple subscribers when a user's status changes — no coupling between publisher and subscribers.",
    },
  },
  {
    slug: "documentation",
    category: "engineering",
    related: ["readme", "changelog", "maintainability", "convention", "specification"],
    en: {
      word: "documentation",
      definition: "Written explanations of how software works — API references, architecture guides, inline comments, and READMEs. Good documentation reduces onboarding time and preserves context for future maintainers. The best documentation explains the why, not just the what.",
      example: "Without documentation, only the original author knows why this workaround exists.",
    },
    es: {
      word: "documentation",
      definition: "Explicaciones escritas de como funciona el software: referencias de API, guias de arquitectura, comentarios en linea y READMEs. La buena documentacion reduce el tiempo de incorporacion y preserva el contexto para los futuros mantenedores. La mejor documentacion explica el por que, no solo el que.",
      example: "Without documentation, only the original author knows why this workaround exists.",
    },
  },
  {
    slug: "dry",
    category: "engineering",
    related: ["code-duplication", "reusability", "refactor", "single-responsibility"],
    en: {
      word: "DRY",
      definition: "Short for Don't Repeat Yourself. A principle stating that every piece of knowledge should have a single, authoritative representation in a system. Violating DRY creates duplication that leads to inconsistency when one copy is updated and others are not.",
      example: "Extract the tax calculation into a shared function — DRY means the logic lives in one place and is fixed once.",
    },
    es: {
      word: "DRY",
      definition: "Abreviatura de Don't Repeat Yourself (No te repitas). Un principio que establece que cada pieza de conocimiento debe tener una unica representacion autoritativa en un sistema. Violar DRY crea duplicacion que lleva a inconsistencias cuando una copia se actualiza y otras no.",
      example: "Extract the tax calculation into a shared function — DRY means the logic lives in one place and is fixed once.",
    },
  },
  {
    slug: "fail-fast",
    category: "engineering",
    related: ["robustness", "validation", "error", "debugging"],
    en: {
      word: "fail fast",
      definition: "A design principle where a system immediately reports an error when something unexpected happens, rather than continuing with invalid state. Fail-fast systems are easier to debug because errors surface close to their source, not in a distant caller.",
      example: "Validate the config at startup and crash with a clear error message — fail fast prevents mysterious failures later.",
    },
    es: {
      word: "fail fast",
      definition: "Un principio de diseno donde un sistema reporta inmediatamente un error cuando ocurre algo inesperado, en lugar de continuar con un estado invalido. Los sistemas fail-fast son mas faciles de depurar porque los errores aparecen cerca de su origen, no en un llamador lejano.",
      example: "Validate the config at startup and crash with a clear error message — fail fast prevents mysterious failures later.",
    },
  },
  {
    slug: "idempotency",
    category: "engineering",
    related: ["retry", "api", "rest", "http", "distributed-systems"],
    wordForms: [
      {
        form: "idempotent",
        partOfSpeech: "adjective",
        en: "Producing the same result regardless of how many times applied",
        es: "Que produce el mismo resultado independientemente de cuantas veces se aplique",
        example: "PUT requests should be idempotent — applying the same update twice must not double-charge a user.",
      },
    ],
    en: {
      word: "idempotency",
      definition: "The property of an operation that produces the same result whether applied once or many times. In HTTP, GET, PUT, and DELETE are idempotent; POST is usually not. Idempotent APIs are safe to retry on failure without risking double-execution.",
      example: "Make the payment endpoint idempotent — retrying a duplicate request must not charge the user twice.",
    },
    es: {
      word: "idempotency",
      definition: "La propiedad de una operacion que produce el mismo resultado tanto si se aplica una como muchas veces. En HTTP, GET, PUT y DELETE son idempotentes; POST generalmente no lo es. Las APIs idempotentes son seguras de reintentar ante un fallo sin riesgo de doble ejecucion.",
      example: "Make the payment endpoint idempotent — retrying a duplicate request must not charge the user twice.",
    },
  },
  {
    slug: "immutability",
    category: "engineering",
    related: ["immutable", "mutable", "functional-programming", "concurrency", "value-type"],
    en: {
      word: "immutability",
      definition: "The practice or design property of not allowing data to change after creation. Immutable data is easier to reason about, inherently thread-safe, and free from accidental side effects. A core concept in functional programming and React state management.",
      example: "Using immutable objects for shared state eliminates race conditions — no thread can modify what another is reading.",
    },
    es: {
      word: "immutability",
      definition: "La practica o propiedad de diseno de no permitir que los datos cambien tras su creacion. Los datos inmutables son mas faciles de razonar, son intrinsecamente thread-safe y estan libres de efectos secundarios accidentales. Es un concepto central en la programacion funcional y la gestion de estado en React.",
      example: "Using immutable objects for shared state eliminates race conditions — no thread can modify what another is reading.",
    },
  },
  {
    slug: "inversion-of-control",
    category: "engineering",
    related: ["dependency-injection", "design-pattern", "framework", "coupling"],
    en: {
      word: "inversion of control",
      definition: "A design principle where control of program flow and object creation is delegated to a framework or container rather than managed by the application code. Related to dependency injection. The framework calls your code, not the other way around. Often abbreviated IoC.",
      example: "With IoC, you register a request handler and the framework calls it — you do not call the framework.",
    },
    es: {
      word: "inversion of control",
      definition: "Un principio de diseno donde el control del flujo del programa y la creacion de objetos se delega a un framework o contenedor en lugar de ser gestionado por el codigo de la aplicacion. Relacionado con la inyeccion de dependencias. El framework llama a tu codigo, no al reves. A menudo abreviado como IoC.",
      example: "With IoC, you register a request handler and the framework calls it — you do not call the framework.",
    },
  },
  {
    slug: "kiss",
    category: "engineering",
    related: ["simplicity", "yagni", "overengineering", "complexity"],
    en: {
      word: "KISS",
      definition: "Short for Keep It Simple, Stupid (or Keep It Simple and Straightforward). A design principle stating that simplicity should be a key goal and unnecessary complexity avoided. The simplest solution that correctly solves the problem is usually the best.",
      example: "Don't over-engineer this — KISS: a plain dictionary lookup is simpler than building a custom state machine.",
    },
    es: {
      word: "KISS",
      definition: "Abreviatura de Keep It Simple, Stupid (o Keep It Simple and Straightforward, Mantelo simple y directo). Un principio de diseno que establece que la simplicidad debe ser un objetivo clave y evitar la complejidad innecesaria. La solucion mas simple que resuelve correctamente el problema suele ser la mejor.",
      example: "Don't over-engineer this — KISS: a plain dictionary lookup is simpler than building a custom state machine.",
    },
  },
  {
    slug: "loose-coupling",
    category: "engineering",
    related: ["coupling", "cohesion", "dependency-injection", "modularity", "separation-of-concerns"],
    en: {
      word: "loose coupling",
      definition: "A design goal where modules interact through stable, minimal interfaces and know as little as possible about each other's internals. Loose coupling makes it easy to swap, test, or modify one module without affecting others.",
      example: "Event-based communication achieves loose coupling — the publisher does not know or care who listens.",
    },
    es: {
      word: "loose coupling",
      definition: "Un objetivo de diseno donde los modulos interactuan a traves de interfaces estables y minimas, y saben lo menos posible sobre los internos de los demas. El acoplamiento debil facilita intercambiar, probar o modificar un modulo sin afectar a los demas.",
      example: "Event-based communication achieves loose coupling — the publisher does not know or care who listens.",
    },
  },
  {
    slug: "overengineering",
    category: "engineering",
    related: ["yagni", "kiss", "complexity", "technical-debt"],
    en: {
      word: "overengineering",
      definition: "Building a solution that is more complex than the problem requires. Common causes include anticipating requirements that never arrive, adding flexibility 'just in case', or applying heavy patterns to simple problems. Overengineered code is hard to understand and maintain.",
      example: "A plain REST API is fine — adding a message queue, GraphQL layer, and event sourcing is overengineering a simple CRUD app.",
    },
    es: {
      word: "overengineering",
      definition: "Construir una solucion mas compleja de lo que el problema requiere. Las causas comunes incluyen anticipar requisitos que nunca llegan, agregar flexibilidad 'por si acaso' o aplicar patrones pesados a problemas simples. El codigo sobrediseado es dificil de entender y mantener.",
      example: "A plain REST API is fine — adding a message queue, GraphQL layer, and event sourcing is overengineering a simple CRUD app.",
    },
  },
  {
    slug: "separation-of-concerns",
    category: "engineering",
    related: ["single-responsibility", "modularity", "coupling", "cohesion", "solid"],
    en: {
      word: "separation of concerns",
      definition: "A design principle that divides a system into distinct sections, each responsible for a specific concern. Each section handles one aspect (routing, business logic, data access) and does not mix in other responsibilities. Reduces coupling and improves maintainability.",
      example: "Separation of concerns: the React component displays data only — fetching and transforming happens in a hook.",
    },
    es: {
      word: "separation of concerns",
      definition: "Un principio de diseno que divide un sistema en secciones distintas, cada una responsable de una preocupacion especifica. Cada seccion maneja un aspecto (enrutamiento, logica de negocio, acceso a datos) y no mezcla otras responsabilidades. Reduce el acoplamiento y mejora la mantenibilidad.",
      example: "Separation of concerns: the React component displays data only — fetching and transforming happens in a hook.",
    },
  },
  {
    slug: "single-responsibility",
    category: "engineering",
    related: ["solid", "cohesion", "separation-of-concerns", "modularity", "coupling"],
    en: {
      word: "single responsibility",
      definition: "A design principle stating that a class or module should have one, and only one, reason to change. Part of the SOLID principles. Keeps modules focused, easier to test, and less likely to break when adjacent features change.",
      example: "This class sends emails AND validates addresses — split it. Single responsibility: one job per class.",
    },
    es: {
      word: "single responsibility",
      definition: "Un principio de diseno que establece que una clase o modulo debe tener una, y solo una, razon para cambiar. Forma parte de los principios SOLID. Mantiene los modulos enfocados, mas faciles de probar y menos propensos a romperse cuando cambian funcionalidades adyacentes.",
      example: "This class sends emails AND validates addresses — split it. Single responsibility: one job per class.",
    },
  },
  {
    slug: "solid",
    category: "engineering",
    related: ["single-responsibility", "design-pattern", "coupling", "dependency-injection", "inheritance"],
    en: {
      word: "SOLID",
      definition: "An acronym for five object-oriented design principles: Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion. Following SOLID leads to code that is flexible, maintainable, and easy to test.",
      example: "After the SOLID refactor, each class has one job and depends on interfaces — swapping implementations requires no changes upstream.",
    },
    es: {
      word: "SOLID",
      definition: "Un acronimo de cinco principios de diseno orientado a objetos: Responsabilidad Unica, Abierto/Cerrado, Sustitucion de Liskov, Segregacion de Interfaces e Inversion de Dependencias. Seguir SOLID produce codigo flexible, mantenible y facil de probar.",
      example: "After the SOLID refactor, each class has one job and depends on interfaces — swapping implementations requires no changes upstream.",
    },
  },
  {
    slug: "technical-debt",
    category: "engineering",
    related: ["maintainability", "refactor", "sustainability", "complexity", "code-smell"],
    en: {
      word: "technical debt",
      definition: "The accumulated cost of shortcuts, quick fixes, and deferred work in a codebase. Like financial debt, it accrues interest — the longer it is left, the more expensive it becomes to address. Managed by allocating regular time for refactoring and improvement.",
      example: "We skipped writing tests to meet the deadline — that technical debt will slow every future feature in this area.",
    },
    es: {
      word: "technical debt",
      definition: "El coste acumulado de los atajos, las soluciones rapidas y el trabajo aplazado en una base de codigo. Como la deuda financiera, genera intereses: cuanto mas tiempo se deja, mas caro resulta abordarla. Se gestiona asignando tiempo regular a la refactorizacion y la mejora.",
      example: "We skipped writing tests to meet the deadline — that technical debt will slow every future feature in this area.",
    },
  },
  {
    slug: "yagni",
    category: "engineering",
    related: ["kiss", "overengineering", "simplicity", "dry"],
    en: {
      word: "YAGNI",
      definition: "Short for You Aren't Gonna Need It. A principle that says do not add functionality until it is actually needed. Avoid building features for hypothetical future requirements that may never arrive. Part of Extreme Programming (XP) practices.",
      example: "Don't add the caching layer now — YAGNI. If performance becomes a problem, add it then with real data.",
    },
    es: {
      word: "YAGNI",
      definition: "Abreviatura de You Aren't Gonna Need It (No lo vas a necesitar). Un principio que dice que no se debe agregar funcionalidad hasta que sea realmente necesaria. Evita construir funcionalidades para requisitos futuros hipoteticos que quiza nunca lleguen. Forma parte de las practicas de Extreme Programming (XP).",
      example: "Don't add the caching layer now — YAGNI. If performance becomes a problem, add it then with real data.",
    },
  },
  // ── distributed systems ───────────────────────────────────────────────────
  {
    slug: "eventual-consistency",
    category: "distributed-systems",
    related: ["consistency", "availability", "replication", "partition", "durability"],
    en: {
      word: "eventual consistency",
      definition: "A consistency model where a distributed system guarantees that, given no new updates, all nodes will eventually converge to the same value. Used in systems that prioritize availability over immediate consistency, such as many NoSQL databases and DNS.",
      example: "In an eventually consistent system, reading your own write may return stale data for a few seconds after the write.",
    },
    es: {
      word: "eventual consistency",
      definition: "Un modelo de consistencia donde un sistema distribuido garantiza que, en ausencia de nuevas actualizaciones, todos los nodos convergeran eventualmente al mismo valor. Se usa en sistemas que priorizan la disponibilidad sobre la consistencia inmediata, como muchas bases de datos NoSQL y el DNS.",
      example: "In an eventually consistent system, reading your own write may return stale data for a few seconds after the write.",
    },
  },
  {
    slug: "failover",
    category: "distributed-systems",
    related: ["availability", "fault-tolerance", "redundancy", "replication", "heartbeat"],
    en: {
      word: "failover",
      definition: "The automatic or manual process of switching to a backup system, server, or component when the primary one fails. Failover is a key mechanism for achieving high availability and minimizing downtime.",
      example: "The primary database went down, but automatic failover switched traffic to the replica within 30 seconds.",
    },
    es: {
      word: "failover",
      definition: "El proceso automatico o manual de cambiar a un sistema, servidor o componente de respaldo cuando el principal falla. El failover es un mecanismo clave para lograr alta disponibilidad y minimizar el tiempo de inactividad.",
      example: "The primary database went down, but automatic failover switched traffic to the replica within 30 seconds.",
    },
  },
  {
    slug: "heartbeat",
    category: "distributed-systems",
    related: ["failover", "availability", "timeout", "monitoring"],
    en: {
      word: "heartbeat",
      definition: "A periodic signal sent by a component to indicate it is still alive and functioning. If a heartbeat is not received within a timeout window, the system assumes the component has failed and triggers failover or alerts.",
      example: "The load balancer removes a server from rotation if it misses three consecutive heartbeat checks.",
    },
    es: {
      word: "heartbeat",
      definition: "Una senal periodica enviada por un componente para indicar que sigue vivo y funcionando. Si no se recibe un heartbeat dentro del tiempo de espera configurado, el sistema asume que el componente ha fallado y activa el failover o las alertas.",
      example: "The load balancer removes a server from rotation if it misses three consecutive heartbeat checks.",
    },
  },
  {
    slug: "leader-election",
    category: "distributed-systems",
    related: ["partition", "quorum", "replication", "consistency"],
    en: {
      word: "leader election",
      definition: "A distributed systems algorithm that selects one node among many to act as the coordinator or primary for a given task. Necessary when only one node should perform an action at a time. Common in databases and cluster managers like ZooKeeper and etcd.",
      example: "After the primary node crashed, the Raft consensus algorithm ran leader election and chose a new leader in under a second.",
    },
    es: {
      word: "leader election",
      definition: "Un algoritmo de sistemas distribuidos que selecciona un nodo entre varios para actuar como coordinador o primario para una tarea determinada. Necesario cuando solo un nodo debe realizar una accion a la vez. Comun en bases de datos y gestores de clústeres como ZooKeeper y etcd.",
      example: "After the primary node crashed, the Raft consensus algorithm ran leader election and chose a new leader in under a second.",
    },
  },
  {
    slug: "partition",
    category: "distributed-systems",
    related: ["availability", "consistency", "leader-election", "quorum"],
    en: {
      word: "partition",
      definition: "In distributed systems, a network partition occurs when some nodes cannot communicate with others due to a network failure. Part of the CAP theorem: during a partition, a system must choose between remaining consistent or remaining available.",
      example: "During the network partition, the two data centers could not sync — the system chose availability over consistency.",
    },
    es: {
      word: "partition",
      definition: "En sistemas distribuidos, una particion de red ocurre cuando algunos nodos no pueden comunicarse con otros debido a un fallo de red. Forma parte del teorema CAP: durante una particion, un sistema debe elegir entre mantener la consistencia o mantener la disponibilidad.",
      example: "During the network partition, the two data centers could not sync — the system chose availability over consistency.",
    },
  },
  {
    slug: "quorum",
    category: "distributed-systems",
    related: ["leader-election", "replication", "partition", "consistency"],
    en: {
      word: "quorum",
      definition: "The minimum number of nodes in a distributed system that must agree on an operation for it to be considered valid. A majority quorum (e.g., 3 of 5 nodes) prevents split-brain scenarios during network partitions.",
      example: "With 5 nodes, a quorum of 3 must acknowledge a write before it commits — this ensures the data survives two node failures.",
    },
    es: {
      word: "quorum",
      definition: "El numero minimo de nodos en un sistema distribuido que deben acordar una operacion para que sea considerada valida. Un quorum de mayoria (por ejemplo, 3 de 5 nodos) previene los escenarios de split-brain durante particiones de red.",
      example: "With 5 nodes, a quorum of 3 must acknowledge a write before it commits — this ensures the data survives two node failures.",
    },
  },
  {
    slug: "redundancy",
    category: "distributed-systems",
    related: ["availability", "fault-tolerance", "replication", "failover"],
    en: {
      word: "redundancy",
      definition: "Having duplicate components — servers, databases, network links — so that if one fails, another takes over. Redundancy is the foundation of high availability and fault tolerance. Deployed across multiple availability zones or regions for geographic resilience.",
      example: "Deploy to at least two availability zones — redundancy ensures the app stays up if one zone has an outage.",
    },
    es: {
      word: "redundancy",
      definition: "Tener componentes duplicados, servidores, bases de datos, enlaces de red, de modo que si uno falla, otro toma el relevo. La redundancia es la base de la alta disponibilidad y la tolerancia a fallos. Se despliega en multiples zonas de disponibilidad o regiones para resiliencia geografica.",
      example: "Deploy to at least two availability zones — redundancy ensures the app stays up if one zone has an outage.",
    },
  },
  {
    slug: "replication",
    category: "distributed-systems",
    related: ["redundancy", "durability", "consistency", "failover", "eventual-consistency"],
    en: {
      word: "replication",
      definition: "The process of copying data from one node to multiple others to ensure durability and availability. Synchronous replication waits for all replicas to confirm before acknowledging a write; asynchronous replication lets replicas catch up later.",
      example: "PostgreSQL replication keeps a standby in sync — if the primary fails, the standby can take over immediately.",
    },
    es: {
      word: "replication",
      definition: "El proceso de copiar datos de un nodo a varios otros para garantizar la durabilidad y la disponibilidad. La replicacion sincrona espera a que todas las replicas confirmen antes de reconocer una escritura; la replicacion asincrona deja que las replicas se pongan al dia mas tarde.",
      example: "PostgreSQL replication keeps a standby in sync — if the primary fails, the standby can take over immediately.",
    },
  },
  {
    slug: "resilience",
    category: "distributed-systems",
    related: ["fault-tolerance", "reliability", "retry", "failover", "availability"],
    en: {
      word: "resilience",
      definition: "The ability of a system to recover quickly from failures and continue operating. A resilient system uses retries, circuit breakers, fallbacks, timeouts, and graceful degradation to handle partial failures without a total outage.",
      example: "The payment service is resilient — it retries with exponential backoff and falls back to a queued payment if the provider is down.",
    },
    es: {
      word: "resilience",
      definition: "La capacidad de un sistema de recuperarse rapidamente de los fallos y seguir funcionando. Un sistema resiliente usa reintentos, circuit breakers, alternativas, timeouts y degradacion gradual para manejar fallos parciales sin una interrupcion total.",
      example: "The payment service is resilient — it retries with exponential backoff and falls back to a queued payment if the provider is down.",
    },
  },
  {
    slug: "retry",
    category: "distributed-systems",
    related: ["idempotency", "timeout", "resilience", "failover"],
    en: {
      word: "retry",
      definition: "Repeating a failed operation automatically, usually after a delay, hoping a transient error resolves. Retries should be applied only to idempotent operations and should use exponential backoff with jitter to avoid thundering herd problems.",
      example: "The API client retries on 503 errors: waits 1 second after the first failure, 2 after the second, 4 after the third.",
    },
    es: {
      word: "retry",
      definition: "Repetir una operacion fallida automaticamente, normalmente tras un retraso, esperando que un error transitorio se resuelva. Los reintentos deben aplicarse solo a operaciones idempotentes y deben usar backoff exponencial con jitter para evitar el problema del thundering herd.",
      example: "The API client retries on 503 errors: waits 1 second after the first failure, 2 after the second, 4 after the third.",
    },
  },
  // ── experimentation ───────────────────────────────────────────────────────
  {
    slug: "accuracy",
    category: "experimentation",
    related: ["precision", "correctness", "verification", "testing"],
    en: {
      word: "accuracy",
      definition: "The degree to which a measurement, prediction, or result reflects the true value. In machine learning, accuracy is the fraction of correct predictions out of all predictions. High accuracy does not always mean a model is useful — check precision and recall too.",
      example: "The model has 95% accuracy on the test set, but check precision and recall before shipping to production.",
    },
    es: {
      word: "accuracy",
      definition: "El grado en que una medicion, prediccion o resultado refleja el valor verdadero. En machine learning, la exactitud es la fraccion de predicciones correctas sobre el total. Alta exactitud no siempre significa que un modelo sea util: revisa tambien la precision y el recall.",
      example: "The model has 95% accuracy on the test set, but check precision and recall before shipping to production.",
    },
  },
  {
    slug: "deterministic",
    category: "experimentation",
    related: ["nondeterministic", "reproducibility", "testing", "algorithm"],
    en: {
      word: "deterministic",
      definition: "Describes an algorithm or system that always produces the same output given the same input and starting conditions. Deterministic behavior makes testing, debugging, and reproducibility straightforward.",
      example: "Sorting algorithms must be deterministic — the same input array must always produce the same sorted result.",
    },
    es: {
      word: "deterministic",
      definition: "Describe un algoritmo o sistema que siempre produce la misma salida dadas las mismas entradas y condiciones iniciales. El comportamiento deterministico hace que las pruebas, la depuracion y la reproducibilidad sean sencillas.",
      example: "Sorting algorithms must be deterministic — the same input array must always produce the same sorted result.",
    },
  },
  {
    slug: "nondeterministic",
    category: "experimentation",
    related: ["deterministic", "randomness", "concurrency", "testing"],
    en: {
      word: "nondeterministic",
      definition: "Describes a system or algorithm whose outcome can vary even with the same input, due to randomness, concurrency, timing, or external state. Nondeterminism makes testing harder and is a common cause of flaky tests.",
      example: "Tests that depend on the current time are nondeterministic — they may pass today and fail tomorrow.",
    },
    es: {
      word: "nondeterministic",
      definition: "Describe un sistema o algoritmo cuyo resultado puede variar incluso con la misma entrada, debido a la aleatoriedad, la concurrencia, el tiempo o el estado externo. El no determinismo hace que las pruebas sean mas dificiles y es una causa comun de los tests flaky.",
      example: "Tests that depend on the current time are nondeterministic — they may pass today and fail tomorrow.",
    },
  },
  {
    slug: "reproducibility",
    category: "experimentation",
    related: ["deterministic", "verification", "testing", "sampling"],
    en: {
      word: "reproducibility",
      definition: "The ability to get the same result by repeating an experiment or process under the same conditions. Reproducible builds, experiments, and tests increase confidence. Achieved by pinning dependency versions, fixing random seeds, and documenting environment setup.",
      example: "Pin your dependency versions for reproducibility — the build should produce the same artifact every run.",
    },
    es: {
      word: "reproducibility",
      definition: "La capacidad de obtener el mismo resultado repitiendo un experimento o proceso en las mismas condiciones. Las compilaciones, experimentos y pruebas reproducibles aumentan la confianza. Se consigue fijando versiones de dependencias, semillas de aleatoriedad y documentando la configuracion del entorno.",
      example: "Pin your dependency versions for reproducibility — the build should produce the same artifact every run.",
    },
  },
  {
    slug: "precision",
    category: "experimentation",
    related: ["accuracy", "recall", "sampling", "verification"],
    en: {
      word: "precision",
      definition: "The consistency or exactness of repeated measurements. In machine learning, precision is the fraction of positive predictions that are actually correct — it measures how often the model is right when it says 'yes'. High precision means few false positives.",
      example: "The spam filter has 99% precision — almost every email it flags as spam really is spam.",
    },
    es: {
      word: "precision",
      definition: "La consistencia o exactitud de mediciones repetidas. En machine learning, la precision es la fraccion de predicciones positivas que son realmente correctas: mide con que frecuencia el modelo tiene razon cuando dice 'si'. Alta precision significa pocos falsos positivos.",
      example: "The spam filter has 99% precision — almost every email it flags as spam really is spam.",
    },
  },
  {
    slug: "randomness",
    category: "experimentation",
    related: ["nondeterministic", "sampling", "deterministic", "security"],
    en: {
      word: "randomness",
      definition: "The lack of pattern or predictability in a sequence of values. In software, randomness is generated by pseudorandom number generators (PRNGs) seeded by entropy. True randomness requires hardware sources. Cryptographic operations require cryptographically secure randomness.",
      example: "Use a cryptographically secure random number generator for session tokens — Math.random() is not random enough.",
    },
    es: {
      word: "randomness",
      definition: "La ausencia de patron o predictibilidad en una secuencia de valores. En software, la aleatoriedad la generan los generadores de numeros pseudoaleatorios (PRNG) inicializados con entropia. La verdadera aleatoriedad requiere fuentes de hardware. Las operaciones criptograficas necesitan aleatoriedad criptograficamente segura.",
      example: "Use a cryptographically secure random number generator for session tokens — Math.random() is not random enough.",
    },
  },
  {
    slug: "sampling",
    category: "experimentation",
    related: ["accuracy", "precision", "deterministic", "benchmark"],
    en: {
      word: "sampling",
      definition: "The process of selecting a representative subset of data from a larger population for analysis. Used when processing the full dataset is too expensive. The sample must be representative to produce valid, generalizable conclusions.",
      example: "We sampled 1% of requests to measure latency distribution — large enough to be statistically significant.",
    },
    es: {
      word: "sampling",
      definition: "El proceso de seleccionar un subconjunto representativo de datos de una poblacion mas grande para su analisis. Se usa cuando procesar el conjunto de datos completo es demasiado costoso. La muestra debe ser representativa para producir conclusiones validas y generalizables.",
      example: "We sampled 1% of requests to measure latency distribution — large enough to be statistically significant.",
    },
  },
  {
    slug: "verification",
    category: "experimentation",
    related: ["validation", "correctness", "testing", "deterministic"],
    en: {
      word: "verification",
      definition: "Checking that a system or artifact meets its specified requirements. Distinct from validation: verification asks 'did we build the thing right?' while validation asks 'did we build the right thing?' Automated tests and code review are forms of verification.",
      example: "Automated tests verify that the function returns the correct result for every specified input.",
    },
    es: {
      word: "verification",
      definition: "Comprobar que un sistema o artefacto cumple sus requisitos especificados. Distinto de la validacion: la verificacion pregunta '¿construimos bien la cosa?' mientras que la validacion pregunta '¿construimos la cosa correcta?' Las pruebas automatizadas y la revision de codigo son formas de verificacion.",
      example: "Automated tests verify that the function returns the correct result for every specified input.",
    },
  },
  // ── performance additions ─────────────────────────────────────────────────
  {
    slug: "concurrency",
    category: "performance",
    related: ["parallelism", "thread", "process", "async", "deadlock"],
    en: {
      word: "concurrency",
      definition: "The ability to handle multiple tasks that overlap in time. Concurrent tasks may interleave on a single CPU (unlike parallelism, which requires simultaneous execution on multiple CPUs). Node.js handles concurrency via an event loop; languages like Go use goroutines.",
      example: "Node.js handles concurrency with an event loop — thousands of requests are in progress at once without blocking threads.",
    },
    es: {
      word: "concurrency",
      definition: "La capacidad de manejar multiples tareas que se solapan en el tiempo. Las tareas concurrentes pueden intercalarse en un unico CPU (a diferencia del paralelismo, que requiere ejecucion simultanea en varios CPUs). Node.js maneja la concurrencia mediante un event loop; lenguajes como Go usan goroutines.",
      example: "Node.js handles concurrency with an event loop — thousands of requests are in progress at once without blocking threads.",
    },
  },
  {
    slug: "lazy-loading",
    category: "performance",
    related: ["optimization", "performance", "memory", "rendering"],
    en: {
      word: "lazy loading",
      definition: "A pattern that defers loading a resource until it is actually needed, rather than loading everything upfront. Reduces initial load time and memory usage. Used for images, JavaScript modules, database relations, and route components.",
      example: "Product images use lazy loading — they load only when the user scrolls them into view.",
    },
    es: {
      word: "lazy loading",
      definition: "Un patron que difiere la carga de un recurso hasta que realmente se necesita, en lugar de cargar todo desde el principio. Reduce el tiempo de carga inicial y el uso de memoria. Se usa para imagenes, modulos JavaScript, relaciones de base de datos y componentes de ruta.",
      example: "Product images use lazy loading — they load only when the user scrolls them into view.",
    },
  },
  {
    slug: "memory-usage",
    category: "performance",
    related: ["memory", "optimization", "performance", "profiler", "bottleneck"],
    en: {
      word: "memory usage",
      definition: "The amount of RAM a program consumes at runtime. High memory usage can slow a system, cause garbage collection pauses, or trigger out-of-memory crashes. Profiling memory usage helps find leaks and unnecessary allocations.",
      example: "Memory usage spikes to 4 GB during peak traffic — profile the heap to find and fix the memory leak.",
    },
    es: {
      word: "memory usage",
      definition: "La cantidad de RAM que consume un programa en tiempo de ejecucion. El alto uso de memoria puede ralentizar un sistema, causar pausas en la recoleccion de basura o provocar bloqueos por falta de memoria. Hacer profiling del uso de memoria ayuda a encontrar fugas y asignaciones innecesarias.",
      example: "Memory usage spikes to 4 GB during peak traffic — profile the heap to find and fix the memory leak.",
    },
  },
  {
    slug: "parallelism",
    category: "performance",
    related: ["concurrency", "thread", "process", "cpu", "workload"],
    en: {
      word: "parallelism",
      definition: "Executing multiple tasks at exactly the same time on separate CPU cores or machines. Parallelism requires true simultaneous execution, unlike concurrency which can be interleaved on a single core. Most effective for CPU-bound tasks like image processing or data transformation.",
      example: "The image resizing job uses parallelism — each worker core processes a separate batch of images simultaneously.",
    },
    es: {
      word: "parallelism",
      definition: "Ejecutar multiples tareas exactamente al mismo tiempo en nucleos de CPU o maquinas separadas. El paralelismo requiere ejecucion verdaderamente simultanea, a diferencia de la concurrencia que puede intercalarse en un unico nucleo. Es mas efectivo para tareas intensivas en CPU como el procesamiento de imagenes o la transformacion de datos.",
      example: "The image resizing job uses parallelism — each worker core processes a separate batch of images simultaneously.",
    },
  },
  {
    slug: "workload",
    category: "performance",
    related: ["throughput", "scalability", "latency", "benchmark", "concurrency"],
    en: {
      word: "workload",
      definition: "The amount of work — requests, data, or computations — that a system must handle over a period of time. Understanding the workload helps design capacity, caching, and scaling strategies. Load testing simulates the expected workload to find bottlenecks before production.",
      example: "The workload peaks at 10,000 requests per second during morning rush — the system must handle this load without degradation.",
    },
    es: {
      word: "workload",
      definition: "La cantidad de trabajo, peticiones, datos o calculos, que un sistema debe manejar en un periodo de tiempo. Entender la carga de trabajo ayuda a disenar estrategias de capacidad, caching y escalado. Las pruebas de carga simulan la carga de trabajo esperada para encontrar cuellos de botella antes de produccion.",
      example: "The workload peaks at 10,000 requests per second during morning rush — the system must handle this load without degradation.",
    },
  },
  // ── code review vocabulary ────────────────────────────────────────────────
  {
    slug: "clean",
    category: "code-review",
    related: ["readable", "simplicity", "refactor", "consistent"],
    en: {
      word: "clean",
      definition: "Describes code that is easy to read, well-organized, free of dead code, and follows consistent conventions. 'Clean Code' is also the title of an influential book by Robert C. Martin. A common compliment in pull request reviews.",
      example: "Nice — this is clean. The naming is clear and there is no dead code anywhere.",
    },
    es: {
      word: "clean",
      definition: "Describe el codigo que es facil de leer, bien organizado, libre de codigo muerto y que sigue convenciones consistentes. 'Clean Code' es tambien el titulo de un influyente libro de Robert C. Martin. Es un cumplido comun en las revisiones de pull requests.",
      example: "Nice — this is clean. The naming is clear and there is no dead code anywhere.",
    },
  },
  {
    slug: "concise",
    category: "code-review",
    related: ["verbose", "readable", "simplicity", "clean"],
    en: {
      word: "concise",
      definition: "Describes code or explanations that are brief without sacrificing clarity. Concise code expresses what it needs to with no unnecessary lines. The opposite of verbose. Used as praise in code reviews.",
      example: "The solution is concise — ten lines that do exactly what is needed, nothing more.",
    },
    es: {
      word: "concise",
      definition: "Describe el codigo o las explicaciones que son breves sin sacrificar la claridad. El codigo conciso expresa lo que necesita sin lineas innecesarias. Es lo opuesto de verbose. Se usa como elogio en las revisiones de codigo.",
      example: "The solution is concise — ten lines that do exactly what is needed, nothing more.",
    },
  },
  {
    slug: "consistent",
    category: "code-review",
    related: ["convention", "consistency", "readable", "clean"],
    en: {
      word: "consistent",
      definition: "Following the same conventions, patterns, and style throughout a codebase. Consistent code looks like it was written by one person, even in a large team. Inconsistency is a common code review observation.",
      example: "The naming is inconsistent — some functions use camelCase and others use snake_case. Pick one and stick to it.",
    },
    es: {
      word: "consistent",
      definition: "Que sigue las mismas convenciones, patrones y estilo en toda la base de codigo. El codigo consistente parece escrito por una sola persona, incluso en equipos grandes. La inconsistencia es una observacion frecuente en las revisiones de codigo.",
      example: "The naming is inconsistent — some functions use camelCase and others use snake_case. Pick one and stick to it.",
    },
  },
  {
    slug: "elegant",
    category: "code-review",
    related: ["clean", "concise", "simplicity", "readable"],
    en: {
      word: "elegant",
      definition: "Describes a solution that is clever, clean, and satisfying — achieving the goal in a notably simple or aesthetically pleasing way. Elegant code solves a hard problem without unnecessary complexity. High praise in a code review.",
      example: "Elegant solution — using a set here avoids the nested loop entirely.",
    },
    es: {
      word: "elegant",
      definition: "Describe una solucion que es ingeniosa, limpia y satisfactoria: logra el objetivo de una manera notablemente simple o estetica. El codigo elegante resuelve un problema dificil sin complejidad innecesaria. Es un gran elogio en una revision de codigo.",
      example: "Elegant solution — using a set here avoids the nested loop entirely.",
    },
  },
  {
    slug: "fragile",
    category: "code-review",
    related: ["robustness", "maintainability", "reliability", "technical-debt"],
    en: {
      word: "fragile",
      definition: "Describes code that breaks easily when surrounding conditions change. Fragile code has hidden assumptions, relies on implicit ordering, or handles only the happy path. A warning flag in code reviews that signals the code needs hardening.",
      example: "This parsing is fragile — it will break if the API adds a new field or changes the date format.",
    },
    es: {
      word: "fragile",
      definition: "Describe el codigo que se rompe facilmente cuando las condiciones circundantes cambian. El codigo fragil tiene supuestos ocultos, depende de un orden implicito o solo maneja el camino feliz. Es una advertencia en las revisiones de codigo que indica que el codigo necesita endurecerse.",
      example: "This parsing is fragile — it will break if the API adds a new field or changes the date format.",
    },
  },
  {
    slug: "inefficient",
    category: "code-review",
    related: ["efficiency", "performance", "optimization", "bottleneck"],
    en: {
      word: "inefficient",
      definition: "Describes code that uses more time, memory, or other resources than necessary. Commonly used to flag O(n²) algorithms, N+1 database query patterns, or unnecessary re-renders. Opposite of efficient.",
      example: "This loop is inefficient — you're making one database query per item. Batch them into a single query.",
    },
    es: {
      word: "inefficient",
      definition: "Describe el codigo que usa mas tiempo, memoria u otros recursos de los necesarios. Se usa comunmente para senalar algoritmos O(n²), el patron de consultas N+1 en bases de datos o re-renderizados innecesarios. Es lo contrario de eficiente.",
      example: "This loop is inefficient — you're making one database query per item. Batch them into a single query.",
    },
  },
  {
    slug: "intuitive",
    category: "code-review",
    related: ["usability", "readable", "clean", "convention"],
    en: {
      word: "intuitive",
      definition: "Describes code or an interface that behaves in the way a developer or user would naturally expect, with no need for extra explanation. Intuitive APIs reduce the need for documentation lookups.",
      example: "The API is intuitive — the endpoint names match what they do and the response structure is what you would expect.",
    },
    es: {
      word: "intuitive",
      definition: "Describe el codigo o una interfaz que se comporta de la manera que un desarrollador o usuario esperaria naturalmente, sin necesidad de explicaciones adicionales. Las APIs intuitivas reducen la necesidad de consultar documentacion.",
      example: "The API is intuitive — the endpoint names match what they do and the response structure is what you would expect.",
    },
  },
  {
    slug: "misleading",
    category: "code-review",
    related: ["readable", "documentation", "convention", "clean"],
    en: {
      word: "misleading",
      definition: "Describes a name, comment, or structure that implies something different from what the code actually does. Misleading code is worse than undocumented code because it actively sends the reader in the wrong direction.",
      example: "The function is called getUser but it also creates one if it doesn't exist — that name is misleading.",
    },
    es: {
      word: "misleading",
      definition: "Describe un nombre, comentario o estructura que implica algo diferente de lo que el codigo realmente hace. El codigo que induce a error es peor que el codigo no documentado porque dirige activamente al lector en la direccion equivocada.",
      example: "The function is called getUser but it also creates one if it doesn't exist — that name is misleading.",
    },
  },
  {
    slug: "redundant",
    category: "code-review",
    related: ["dry", "code-duplication", "unnecessary", "clean"],
    en: {
      word: "redundant",
      definition: "Describes code, logic, or data that is duplicated or unnecessary because it adds no new information or behavior. Redundant code increases maintenance burden. Common code review comment.",
      example: "This null check is redundant — the value is guaranteed to exist by the time we reach this line.",
    },
    es: {
      word: "redundant",
      definition: "Describe el codigo, la logica o los datos que estan duplicados o son innecesarios porque no agregan nueva informacion ni comportamiento. El codigo redundante aumenta la carga de mantenimiento. Es un comentario frecuente en las revisiones de codigo.",
      example: "This null check is redundant — the value is guaranteed to exist by the time we reach this line.",
    },
  },
  {
    slug: "scalable",
    category: "code-review",
    related: ["scalability", "performance", "modularity", "efficiency"],
    en: {
      word: "scalable",
      definition: "Describes a system or piece of code that can handle increased load or growing data by adding resources, without requiring a redesign. The adjective form of scalability. Used in code reviews to praise or warn about future growth.",
      example: "This approach is not scalable — a full table scan will time out once the table reaches 10 million rows.",
    },
    es: {
      word: "scalable",
      definition: "Describe un sistema o fragmento de codigo que puede manejar mayor carga o datos crecientes agregando recursos, sin necesidad de rediseno. Es la forma adjetiva de scalability. Se usa en revisiones de codigo para elogiar o advertir sobre el crecimiento futuro.",
      example: "This approach is not scalable — a full table scan will time out once the table reaches 10 million rows.",
    },
  },
  {
    slug: "unnecessary",
    category: "code-review",
    related: ["yagni", "redundant", "overengineering", "simplicity"],
    en: {
      word: "unnecessary",
      definition: "More than what is needed for the task. Used in code reviews to flag dead code, unused imports, extra abstraction layers, or features built speculatively. Removing unnecessary code reduces complexity.",
      example: "This abstraction layer is unnecessary — the function has exactly one caller and the indirection adds no value.",
    },
    es: {
      word: "unnecessary",
      definition: "Mas de lo que se necesita para la tarea. Se usa en revisiones de codigo para senalar codigo muerto, importaciones no usadas, capas de abstraccion extra o funcionalidades construidas especulativamente. Eliminar el codigo innecesario reduce la complejidad.",
      example: "This abstraction layer is unnecessary — the function has exactly one caller and the indirection adds no value.",
    },
  },
  {
    slug: "verbose",
    category: "code-review",
    related: ["concise", "readable", "simplicity", "clean"],
    en: {
      word: "verbose",
      definition: "Using more words, lines, or code than needed to express something. Verbose code is not necessarily wrong, but it can obscure intent and make reviewing harder. The opposite of concise. A gentle critique in code reviews.",
      example: "This is verbose — replace those 12 lines with a single array.map() call.",
    },
    es: {
      word: "verbose",
      definition: "Usar mas palabras, lineas o codigo del necesario para expresar algo. El codigo verbose no es necesariamente incorrecto, pero puede oscurecer la intencion y dificultar la revision. Es lo contrario de concise. Es una critica suave en las revisiones de codigo.",
      example: "This is verbose — replace those 12 lines with a single array.map() call.",
    },
  },
  // ── agile / engineering workflow additions ────────────────────────────────
  {
    slug: "acceptance-criteria",
    category: "agile",
    related: ["requirement", "story", "test-case", "verification"],
    en: {
      word: "acceptance criteria",
      definition: "Specific, testable conditions that a feature or user story must meet to be considered done. Written before development starts, in collaboration between product and engineering. Used by QA and product owners to verify the implementation is correct.",
      example: "Acceptance criteria: the form must validate on submit and display inline errors — the current alert dialog does not satisfy this.",
    },
    es: {
      word: "acceptance criteria",
      definition: "Condiciones especificas y verificables que una funcionalidad o historia de usuario debe cumplir para considerarse terminada. Se escriben antes del desarrollo, en colaboracion entre producto e ingenieria. Las usa QA y el product owner para verificar que la implementacion es correcta.",
      example: "Acceptance criteria: the form must validate on submit and display inline errors — the current alert dialog does not satisfy this.",
    },
  },
  {
    slug: "assumption",
    category: "agile",
    related: ["requirement", "estimation", "risk", "dependency"],
    en: {
      word: "assumption",
      definition: "A belief taken as true without proof, used as a basis for a decision or design. Assumptions should be made explicit and validated early because incorrect assumptions cause rework. Common in estimation and architecture decisions.",
      example: "We assumed users log in once per session, but analytics show many re-authenticate every visit — revisit the design.",
    },
    es: {
      word: "assumption",
      definition: "Una creencia que se toma como verdadera sin prueba, usada como base para una decision o un diseno. Los supuestos deben hacerse explicitos y validarse temprano, porque los supuestos incorrectos provocan retrabajos. Son comunes en la estimacion y las decisiones de arquitectura.",
      example: "We assumed users log in once per session, but analytics show many re-authenticate every visit — revisit the design.",
    },
  },
  {
    slug: "estimation",
    category: "agile",
    related: ["story-points", "assumption", "sprint", "deadline"],
    en: {
      word: "estimation",
      definition: "The process of predicting how long a task will take or how much effort it will require. Done in story points, hours, or t-shirt sizes. Estimations are probabilistic, not commitments. They improve with experience and better-defined requirements.",
      example: "The team estimated the feature at 5 story points, but unforeseen complexity made it an 8.",
    },
    es: {
      word: "estimation",
      definition: "El proceso de predecir cuanto tiempo llevara una tarea o cuanto esfuerzo requerira. Se hace en story points, horas o tallas de camiseta. Las estimaciones son probabilisticas, no compromisos. Mejoran con la experiencia y requisitos mejor definidos.",
      example: "The team estimated the feature at 5 story points, but unforeseen complexity made it an 8.",
    },
  },
  {
    slug: "feature-flag",
    category: "agile",
    related: ["deployment", "rollout", "configurability", "testing"],
    en: {
      word: "feature flag",
      definition: "A conditional in code that enables or disables a feature at runtime, controlled by configuration without a deployment. Allows gradual rollouts, A/B testing, and instant rollbacks. Also called feature toggle or feature switch.",
      example: "The new checkout flow is behind a feature flag — enable it for 10% of users first and monitor error rates.",
    },
    es: {
      word: "feature flag",
      definition: "Una condicion en el codigo que habilita o deshabilita una funcionalidad en tiempo de ejecucion, controlada por configuracion sin necesidad de un despliegue. Permite rollouts graduales, pruebas A/B y rollbacks instantaneos. Tambien llamado feature toggle o feature switch.",
      example: "The new checkout flow is behind a feature flag — enable it for 10% of users first and monitor error rates.",
    },
  },
  {
    slug: "incident",
    category: "agile",
    related: ["postmortem", "rollback", "availability", "debugging", "monitoring"],
    en: {
      word: "incident",
      definition: "An unplanned event that causes or could cause a degradation or outage of a service. Incidents are classified by severity (P0 being the most critical), trigger on-call alerts, require immediate response, and are followed by a postmortem.",
      example: "A misconfigured deploy caused a P1 incident — the API returned 500 errors for 15 minutes before rollback.",
    },
    es: {
      word: "incident",
      definition: "Un evento no planificado que causa o podria causar una degradacion o interrupcion de un servicio. Los incidentes se clasifican por severidad (P0 siendo el mas critico), activan alertas de guardia, requieren respuesta inmediata y son seguidos por un postmortem.",
      example: "A misconfigured deploy caused a P1 incident — the API returned 500 errors for 15 minutes before rollback.",
    },
  },
  {
    slug: "postmortem",
    category: "agile",
    related: ["incident", "root-cause", "reliability", "improvement"],
    en: {
      word: "postmortem",
      definition: "A document written after an incident that analyzes what happened, why it happened, what the impact was, and what actions will prevent recurrence. Should be blameless and focus on systemic improvements rather than individual mistakes.",
      example: "The postmortem identified the root cause: a missing index that caused timeouts under load. Action item: add the index and add a query-time alert.",
    },
    es: {
      word: "postmortem",
      definition: "Un documento escrito tras un incidente que analiza que ocurrio, por que ocurrio, cual fue el impacto y que acciones evitaran que se repita. Debe ser sin culpas y centrarse en mejoras sistemicas en lugar de errores individuales.",
      example: "The postmortem identified the root cause: a missing index that caused timeouts under load. Action item: add the index and add a query-time alert.",
    },
  },
  {
    slug: "rollout",
    category: "agile",
    related: ["deployment", "feature-flag", "rollback", "incident"],
    en: {
      word: "rollout",
      definition: "The process of gradually releasing a feature or change to users, often in stages (1%, 10%, 100%). A phased rollout allows monitoring for errors before full release and minimizes the blast radius of any problems.",
      example: "We did a phased rollout — 1% of traffic first, then 10%, then full rollout after 24 hours with no errors.",
    },
    es: {
      word: "rollout",
      definition: "El proceso de lanzar gradualmente una funcionalidad o cambio a los usuarios, a menudo en etapas (1%, 10%, 100%). Un rollout por fases permite monitorear errores antes del lanzamiento completo y minimiza el impacto de cualquier problema.",
      example: "We did a phased rollout — 1% of traffic first, then 10%, then full rollout after 24 hours with no errors.",
    },
  },
  // ── data types ────────────────────────────────────────────────────────────
  {
    slug: "byte",
    category: "syntax",
    related: ["integer", "short", "long", "unsigned-integer"],
    en: {
      word: "byte",
      definition: "A primitive type representing 8 bits of data. A signed byte holds values from -128 to 127; an unsigned byte holds 0 to 255. Used in low-level programming, binary protocols, and file I/O.",
      example: "byte flags = 0b00001010; // stores a bitmask in 8 bits",
    },
    es: {
      word: "byte",
      definition: "Un tipo primitivo que representa 8 bits de datos. Un byte con signo almacena valores de -128 a 127; uno sin signo, de 0 a 255. Se usa en programacion de bajo nivel, protocolos binarios y E/S de archivos.",
      example: "byte flags = 0b00001010; // stores a bitmask in 8 bits",
    },
  },
  {
    slug: "char",
    category: "syntax",
    related: ["string", "integer", "primitive-type"],
    en: {
      word: "char",
      definition: "A primitive type that stores a single character, typically encoded as a Unicode value. In Java and C# a char is 16 bits; in C it is 8 bits. Several chars combined make a string.",
      example: "char initial = 'A'; // stores the single character A",
    },
    es: {
      word: "char",
      definition: "Un tipo primitivo que almacena un solo caracter, normalmente codificado como un valor Unicode. En Java y C# un char tiene 16 bits; en C, 8 bits. Varios chars combinados forman un string.",
      example: "char initial = 'A'; // stores the single character A",
    },
  },
  {
    slug: "double",
    category: "syntax",
    related: ["float", "number", "integer", "primitive-type"],
    en: {
      word: "double",
      definition: "A 64-bit floating-point type that stores decimal numbers with high precision. 'Double' is short for double-precision. It is the default decimal type in Java and C#.",
      example: "double price = 19.99; // 64-bit floating-point value",
    },
    es: {
      word: "double",
      definition: "Un tipo de punto flotante de 64 bits que almacena numeros decimales con alta precision. 'Double' es la abreviatura de doble precision. Es el tipo decimal por defecto en Java y C#.",
      example: "double price = 19.99; // 64-bit floating-point value",
    },
  },
  {
    slug: "float",
    category: "syntax",
    related: ["double", "number", "integer", "primitive-type"],
    en: {
      word: "float",
      definition: "A 32-bit floating-point type for storing decimal numbers. Floats use less memory than doubles but have lower precision. In JavaScript the 'number' type uses 64-bit floats internally.",
      example: "float temperature = 36.6f; // 32-bit floating-point value",
    },
    es: {
      word: "float",
      definition: "Un tipo de punto flotante de 32 bits para almacenar numeros decimales. Los floats usan menos memoria que los doubles pero tienen menor precision. En JavaScript el tipo 'number' usa floats de 64 bits internamente.",
      example: "float temperature = 36.6f; // 32-bit floating-point value",
    },
  },
  {
    slug: "integer",
    category: "syntax",
    related: ["long", "short", "byte", "float", "double", "number", "primitive-type"],
    wordForms: [
      {
        form: "integer",
        partOfSpeech: "noun",
        en: "A whole-number data type",
        es: "Un tipo de dato de numero entero",
        example: "Declare an integer to count the number of retries.",
      },
      {
        form: "int",
        partOfSpeech: "noun (abbreviation)",
        en: "Common short form of integer in code",
        es: "Forma corta comun de integer en codigo",
        example: "int count = 0;",
      },
    ],
    en: {
      word: "integer",
      definition: "A whole-number type with no decimal part. In most languages 'int' is 32 bits and holds values from -2,147,483,648 to 2,147,483,647. Use 'long' when you need a larger range.",
      example: "int retryCount = 3; // whole number, no decimal part",
    },
    es: {
      word: "integer",
      definition: "Un tipo de numero entero sin parte decimal. En la mayoria de lenguajes 'int' tiene 32 bits y almacena valores de -2.147.483.648 a 2.147.483.647. Usa 'long' cuando necesitas un rango mayor.",
      example: "int retryCount = 3; // whole number, no decimal part",
    },
  },
  {
    slug: "long",
    category: "syntax",
    related: ["integer", "short", "byte", "primitive-type"],
    en: {
      word: "long",
      definition: "A 64-bit integer type that holds larger values than a standard int. In Java and C# it ranges from about -9.2 to 9.2 quintillion. Use it for IDs, timestamps, or any count that could exceed 2 billion.",
      example: "long timestamp = 1_716_000_000_000L; // milliseconds since epoch",
    },
    es: {
      word: "long",
      definition: "Un tipo entero de 64 bits que almacena valores mas grandes que un int estandar. En Java y C# va de aproximadamente -9,2 a 9,2 trillones. Usalo para IDs, timestamps o cualquier contador que pueda superar los 2000 millones.",
      example: "long timestamp = 1_716_000_000_000L; // milliseconds since epoch",
    },
  },
  {
    slug: "number",
    category: "syntax",
    related: ["integer", "float", "double", "boolean", "string", "primitive-type"],
    en: {
      word: "number",
      definition: "In JavaScript and TypeScript, 'number' is the single numeric type for both integers and floating-point values. It uses 64-bit IEEE 754 double precision under the hood.",
      example: "const age: number = 30; // integers and decimals both use 'number'",
    },
    es: {
      word: "number",
      definition: "En JavaScript y TypeScript, 'number' es el unico tipo numerico tanto para enteros como para valores de punto flotante. Usa doble precision IEEE 754 de 64 bits internamente.",
      example: "const age: number = 30; // integers and decimals both use 'number'",
    },
  },
  {
    slug: "short",
    category: "syntax",
    related: ["integer", "long", "byte", "primitive-type"],
    en: {
      word: "short",
      definition: "A 16-bit integer type that holds values from -32,768 to 32,767. Shorts use less memory than ints and are useful when working with compact data formats or hardware registers.",
      example: "short port = 8080; // port numbers fit in a 16-bit short",
    },
    es: {
      word: "short",
      definition: "Un tipo entero de 16 bits que almacena valores de -32.768 a 32.767. Los shorts usan menos memoria que los ints y son utiles al trabajar con formatos de datos compactos o registros de hardware.",
      example: "short port = 8080; // port numbers fit in a 16-bit short",
    },
  },
  {
    slug: "unsigned-integer",
    category: "syntax",
    related: ["integer", "byte", "short", "long", "primitive-type"],
    en: {
      word: "unsigned integer",
      definition: "An integer type that stores only non-negative values (0 and above). Because no bit is needed for the sign, it doubles the positive range compared to a signed integer of the same size.",
      example: "uint32_t size = 4294967295u; // max value for a 32-bit unsigned integer",
    },
    es: {
      word: "unsigned integer",
      definition: "Un tipo entero que almacena solo valores no negativos (0 en adelante). Como no se necesita un bit para el signo, duplica el rango positivo respecto a un entero con signo del mismo tamano.",
      example: "uint32_t size = 4294967295u; // max value for a 32-bit unsigned integer",
    },
  },
  {
    slug: "map",
    category: "syntax",
    related: ["dictionary", "set", "array", "object", "key"],
    en: {
      word: "map",
      definition: "A collection that stores key-value pairs where each key is unique. You look up values by key in O(1) average time. In JavaScript the built-in Map object preserves insertion order and allows any type as a key.",
      example: "const scores = new Map<string, number>(); scores.set('Alice', 95);",
    },
    es: {
      word: "map",
      definition: "Una coleccion que almacena pares clave-valor donde cada clave es unica. Se recuperan valores por clave en tiempo O(1) promedio. En JavaScript el objeto Map integrado conserva el orden de insercion y permite cualquier tipo como clave.",
      example: "const scores = new Map<string, number>(); scores.set('Alice', 95);",
    },
  },
  {
    slug: "struct",
    category: "syntax",
    related: ["class", "object", "field", "record", "value-type"],
    en: {
      word: "struct",
      definition: "A composite data type that groups related fields under one name, similar to a class but typically without methods. In C and Go, structs are value types. In C# a struct is also a value type, while a class is a reference type.",
      example: "type Point struct { X int; Y int } // Go struct with two fields",
    },
    es: {
      word: "struct",
      definition: "Un tipo de dato compuesto que agrupa campos relacionados bajo un mismo nombre, similar a una clase pero tipicamente sin metodos. En C y Go, los structs son tipos por valor. En C# un struct tambien es un tipo por valor, mientras que una clase es un tipo por referencia.",
      example: "type Point struct { X int; Y int } // Go struct with two fields",
    },
  },
  {
    slug: "union",
    category: "syntax",
    related: ["type", "type-annotation", "nullable", "optional"],
    en: {
      word: "union",
      definition: "A type that can hold one of several specified types. In TypeScript a union is written with a pipe: string | number. In C and C++ a union is a memory structure where all members share the same address.",
      example: "type ID = string | number; // ID can be either a string or a number",
    },
    es: {
      word: "union",
      definition: "Un tipo que puede contener uno de varios tipos especificados. En TypeScript un union se escribe con una barra: string | number. En C y C++ un union es una estructura de memoria donde todos los miembros comparten la misma direccion.",
      example: "type ID = string | number; // ID can be either a string or a number",
    },
  },
  {
    slug: "coercion",
    category: "syntax",
    related: ["cast", "type", "convert", "union"],
    en: {
      word: "coercion",
      definition: "Automatic or implicit conversion of a value from one type to another performed by the language at runtime. In JavaScript, adding a number to a string coerces the number into a string. Coercion can cause unexpected bugs.",
      example: "console.log(1 + '2'); // '12' — JavaScript coerces 1 to a string",
    },
    es: {
      word: "coercion",
      definition: "Conversion automatica o implicita de un valor de un tipo a otro realizada por el lenguaje en tiempo de ejecucion. En JavaScript, sumar un numero a un string convierte el numero en string. La coercion puede causar bugs inesperados.",
      example: "console.log(1 + '2'); // '12' — JavaScript coerces 1 to a string",
    },
  },
  {
    slug: "immutable",
    category: "syntax",
    related: ["mutable", "constant", "value-type", "string"],
    en: {
      word: "immutable",
      definition: "Describes a value or object that cannot be changed after it is created. In JavaScript, strings and numbers are immutable primitives. Using immutable data structures makes code easier to reason about and avoids accidental side effects.",
      example: "const point = Object.freeze({ x: 1, y: 2 }); // immutable object",
    },
    es: {
      word: "immutable",
      definition: "Describe un valor u objeto que no puede cambiar despues de ser creado. En JavaScript, los strings y numeros son primitivos inmutables. Usar estructuras de datos inmutables facilita razonar sobre el codigo y evita efectos secundarios accidentales.",
      example: "const point = Object.freeze({ x: 1, y: 2 }); // immutable object",
    },
  },
  {
    slug: "mutable",
    category: "syntax",
    related: ["immutable", "variable", "reference-type", "object"],
    en: {
      word: "mutable",
      definition: "Describes a value or object that can be changed after it is created. In JavaScript, objects and arrays are mutable by default. Mutable state shared across a program can make bugs harder to track down.",
      example: "const list = [1, 2, 3]; list.push(4); // list is mutable",
    },
    es: {
      word: "mutable",
      definition: "Describe un valor u objeto que puede cambiar despues de ser creado. En JavaScript, los objetos y arrays son mutables por defecto. El estado mutable compartido en un programa puede dificultar la depuracion de errores.",
      example: "const list = [1, 2, 3]; list.push(4); // list is mutable",
    },
  },
  {
    slug: "nullable",
    category: "syntax",
    related: ["null", "optional", "type", "type-annotation", "union"],
    en: {
      word: "nullable",
      definition: "A type that can hold either a valid value or null. In TypeScript you express a nullable type as T | null. Explicitly marking a type as nullable makes it clear when the absence of a value is allowed.",
      example: "let username: string | null = null; // nullable string",
    },
    es: {
      word: "nullable",
      definition: "Un tipo que puede contener un valor valido o null. En TypeScript se expresa un tipo nullable como T | null. Marcar explicitamente un tipo como nullable deja claro cuando se permite la ausencia de valor.",
      example: "let username: string | null = null; // nullable string",
    },
  },
  {
    slug: "optional",
    category: "syntax",
    related: ["nullable", "null", "type", "type-annotation", "union"],
    en: {
      word: "optional",
      definition: "A type or parameter that may or may not have a value, often expressed as T | undefined. In TypeScript, a property marked with ? is optional. In Swift and Kotlin, Optional is a built-in type that wraps a value or contains nothing.",
      example: "function greet(name?: string) { } // name is optional — may be undefined",
    },
    es: {
      word: "optional",
      definition: "Un tipo o parametro que puede o no tener un valor, expresado frecuentemente como T | undefined. En TypeScript, una propiedad marcada con ? es opcional. En Swift y Kotlin, Optional es un tipo integrado que envuelve un valor o no contiene nada.",
      example: "function greet(name?: string) { } // name is optional — may be undefined",
    },
  },
  {
    slug: "primitive-type",
    category: "syntax",
    related: ["reference-type", "value-type", "type", "boolean", "integer", "string", "null"],
    en: {
      word: "primitive type",
      definition: "A basic built-in type that is not made up of other types. Examples include int, boolean, float, char, and string. Primitives are usually stored by value and have no methods of their own (though languages like JavaScript wrap them temporarily to allow method calls).",
      example: "let n: number = 42; // number is a primitive type in TypeScript",
    },
    es: {
      word: "primitive type",
      definition: "Un tipo basico integrado que no esta compuesto de otros tipos. Ejemplos: int, boolean, float, char y string. Los primitivos suelen almacenarse por valor y no tienen metodos propios (aunque lenguajes como JavaScript los envuelven temporalmente para permitir llamadas a metodos).",
      example: "let n: number = 42; // number is a primitive type in TypeScript",
    },
  },
  {
    slug: "reference-type",
    category: "syntax",
    related: ["value-type", "primitive-type", "object", "pointer", "mutable"],
    en: {
      word: "reference type",
      definition: "A type whose variable holds a reference (address) pointing to the actual data in memory, not the data itself. Assigning a reference type copies the reference, so both variables point to the same object. In most languages, objects, arrays, and classes are reference types.",
      example: "const a = { x: 1 }; const b = a; b.x = 2; // a.x is now 2 too",
    },
    es: {
      word: "reference type",
      definition: "Un tipo cuya variable almacena una referencia (direccion) que apunta a los datos reales en memoria, no los datos en si. Asignar un tipo por referencia copia la referencia, por lo que ambas variables apuntan al mismo objeto. En la mayoria de lenguajes, los objetos, arrays y clases son tipos por referencia.",
      example: "const a = { x: 1 }; const b = a; b.x = 2; // a.x is now 2 too",
    },
  },
  {
    slug: "type-inference",
    category: "syntax",
    related: ["type", "type-annotation", "generic", "type-safety"],
    en: {
      word: "type inference",
      definition: "The ability of a compiler or interpreter to automatically deduce the type of a variable from its assigned value, without needing an explicit type annotation. TypeScript, Kotlin, Go, and Rust all support type inference.",
      example: "const name = 'Alice'; // TypeScript infers name has type string",
    },
    es: {
      word: "type inference",
      definition: "La capacidad de un compilador o interprete de deducir automaticamente el tipo de una variable a partir de su valor asignado, sin necesidad de una anotacion de tipo explicita. TypeScript, Kotlin, Go y Rust soportan inferencia de tipos.",
      example: "const name = 'Alice'; // TypeScript infers name has type string",
    },
  },
  {
    slug: "type-safety",
    category: "syntax",
    related: ["type", "type-annotation", "type-inference", "cast", "coercion"],
    en: {
      word: "type safety",
      definition: "A property of a language or program that prevents type errors by ensuring operations are only applied to compatible types. Statically typed languages like TypeScript enforce type safety at compile time; dynamically typed languages like JavaScript check at runtime (if at all).",
      example: "// TypeScript catches this at compile time:\nconst n: number = 'hello'; // Error: Type 'string' is not assignable to type 'number'",
    },
    es: {
      word: "type safety",
      definition: "Una propiedad de un lenguaje o programa que previene errores de tipo asegurando que las operaciones solo se apliquen a tipos compatibles. Los lenguajes con tipado estatico como TypeScript aplican la seguridad de tipos en tiempo de compilacion; los de tipado dinamico como JavaScript comprueban en tiempo de ejecucion (si es que lo hacen).",
      example: "// TypeScript catches this at compile time:\nconst n: number = 'hello'; // Error: Type 'string' is not assignable to type 'number'",
    },
  },
  {
    slug: "value-type",
    category: "syntax",
    related: ["reference-type", "primitive-type", "struct", "immutable", "copy"],
    en: {
      word: "value type",
      definition: "A type whose variable holds the actual data directly. Assigning a value type copies the data, so changes to one variable do not affect another. Primitives like int and bool are value types. In C# structs are also value types.",
      example: "int a = 5; int b = a; b = 10; // a is still 5 — copied by value",
    },
    es: {
      word: "value type",
      definition: "Un tipo cuya variable contiene los datos directamente. Asignar un tipo por valor copia los datos, por lo que los cambios en una variable no afectan a otra. Los primitivos como int y bool son tipos por valor. En C# los structs tambien son tipos por valor.",
      example: "int a = 5; int b = a; b = 10; // a is still 5 — copied by value",
    },
  },
  {
    slug: "fieldset",
    category: "frontend",
    related: ["html", "form", "label", "accessibility", "dom"],
    en: {
      word: "fieldset",
      definition: "An HTML element that groups related form controls together, visually and semantically. Combined with a <legend> element it gives the group a caption. Improves accessibility because screen readers announce the group name before each control inside it.",
      example: "<fieldset><legend>Shipping address</legend>... inputs ...</fieldset>",
    },
    es: {
      word: "fieldset",
      definition: "Un elemento HTML que agrupa controles de formulario relacionados de forma visual y semantica. Combinado con un elemento <legend> le da un titulo al grupo. Mejora la accesibilidad porque los lectores de pantalla anuncian el nombre del grupo antes de cada control dentro de el.",
      example: "<fieldset><legend>Shipping address</legend>... inputs ...</fieldset>",
    },
  },
  {
    slug: "union-find",
    category: "data-structures",
    related: ["graph", "set", "algorithm", "tree", "directed-graph"],
    en: {
      word: "union find",
      definition: "A data structure that tracks a collection of elements partitioned into disjoint sets. Supports two operations: find (which set does an element belong to?) and union (merge two sets). Also called a disjoint set union (DSU). Used in graph algorithms like Kruskal's minimum spanning tree and cycle detection.",
      example: "Union find detects a cycle in an undirected graph: if two vertices already share a root, adding an edge between them would create a cycle.",
    },
    es: {
      word: "union find",
      definition: "Una estructura de datos que rastrea una coleccion de elementos particionados en conjuntos disjuntos. Soporta dos operaciones: find (¿a que conjunto pertenece un elemento?) y union (fusionar dos conjuntos). Tambien llamado disjoint set union (DSU). Se usa en algoritmos de grafos como el arbol de expansion minima de Kruskal y la deteccion de ciclos.",
      example: "Union find detects a cycle in an undirected graph: if two vertices already share a root, adding an edge between them would create a cycle.",
    },
  },
];
