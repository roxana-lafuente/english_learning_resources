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
    | "general";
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
    category: "data",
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
    category: "cs",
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
    category: "cs",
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
    category: "cs",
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
    category: "cs",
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
    category: "cs",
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
    category: "cs",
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
    category: "cs",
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
];
