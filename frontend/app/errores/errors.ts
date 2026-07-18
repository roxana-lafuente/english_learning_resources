export interface ErrorExample {
  programmingLanguage: "python" | "javascript";
  triggerCode: string;
  output: string;
  fixCode: string;
}

export interface CodingError {
  slug: string;
  language: "python" | "javascript" | "both";
  related: string[];
  examples: ErrorExample[];
  en: {
    name: string;
    definition: string;
    causes: string[];
    fix: string;
  };
  es: {
    name: string;
    definition: string;
    causes: string[];
    fix: string;
  };
}

export const ERRORS: CodingError[] = [
  {
    slug: "keyerror",
    language: "python",
    related: ["attributeerror", "indexerror", "nameerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `user = {"name": "Alice", "age": 30}
print(user["email"])`,
        output: `Traceback (most recent call last):
  File "app.py", line 2, in <module>
    print(user["email"])
KeyError: 'email'`,
        fixCode: `user = {"name": "Alice", "age": 30}
# Option 1: check first
if "email" in user:
    print(user["email"])

# Option 2: use .get() with a default
print(user.get("email", "not provided"))`,
      },
    ],
    en: {
      name: "KeyError",
      definition:
        "A KeyError is raised in Python when you try to access a dictionary key that does not exist. Python cannot find the key you requested, so it raises this error instead of returning a value.",
      causes: [
        "Accessing a key that was never added to the dictionary.",
        "Typo in the key name (e.g. 'Email' vs 'email').",
        "The key was deleted earlier in the program with del or .pop().",
        "Assuming a key exists without checking, for example when reading API responses or user input.",
      ],
      fix: "Use the .get() method with a default value, or check with the in operator before accessing. If you expect the key to always be there, log or validate the data that builds the dictionary.",
    },
    es: {
      name: "KeyError",
      definition:
        "Un KeyError se lanza en Python cuando intentas acceder a una clave de un diccionario que no existe. Python no puede encontrar la clave que pediste, por lo que lanza este error en lugar de devolver un valor.",
      causes: [
        "Acceder a una clave que nunca fue agregada al diccionario.",
        "Error tipográfico en el nombre de la clave (por ejemplo: 'Email' en vez de 'email').",
        "La clave fue eliminada antes con del o .pop().",
        "Asumir que una clave existe sin verificarlo, por ejemplo al leer respuestas de APIs o datos del usuario.",
      ],
      fix: "Usa el método .get() con un valor por defecto, o verifica con el operador in antes de acceder. Si esperas que la clave siempre esté presente, valida o registra los datos que construyen el diccionario.",
    },
  },
  {
    slug: "typeerror",
    language: "both",
    related: ["valueerror", "attributeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `age = "25"
result = age + 5
print(result)`,
        output: `Traceback (most recent call last):
  File "app.py", line 2, in <module>
    result = age + 5
TypeError: can only concatenate str (not "int") to str`,
        fixCode: `age = "25"
result = int(age) + 5
print(result)  # 30`,
      },
      {
        programmingLanguage: "javascript",
        triggerCode: `const value = null;
console.log(value.toUpperCase());`,
        output: `TypeError: Cannot read properties of null (reading 'toUpperCase')`,
        fixCode: `const value = null;
if (value !== null && value !== undefined) {
  console.log(value.toUpperCase());
}

// Or with optional chaining:
console.log(value?.toUpperCase());`,
      },
    ],
    en: {
      name: "TypeError",
      definition:
        "A TypeError is raised when an operation is applied to a value of the wrong type. In Python it commonly appears when mixing incompatible types in an expression. In JavaScript it appears when you try to call a method on null, undefined, or a non-function.",
      causes: [
        "Mixing strings and numbers in arithmetic without explicit conversion (Python).",
        "Calling a method on null or undefined (JavaScript).",
        "Passing the wrong number of arguments to a function.",
        "Treating a non-iterable value as if it were iterable.",
      ],
      fix: "Convert values to the correct type before using them (e.g. int(), str() in Python). In JavaScript, guard against null and undefined with optional chaining (?.) or explicit checks before calling methods.",
    },
    es: {
      name: "TypeError",
      definition:
        "Un TypeError se lanza cuando se aplica una operación a un valor del tipo incorrecto. En Python aparece comúnmente al mezclar tipos incompatibles en una expresión. En JavaScript aparece cuando intentas llamar un método sobre null, undefined, o algo que no es una función.",
      causes: [
        "Mezclar strings y números en una expresión aritmética sin conversión explícita (Python).",
        "Llamar un método sobre null o undefined (JavaScript).",
        "Pasar la cantidad incorrecta de argumentos a una función.",
        "Tratar un valor no iterable como si fuera iterable.",
      ],
      fix: "Convierte los valores al tipo correcto antes de usarlos (por ejemplo int(), str() en Python). En JavaScript, protégete contra null y undefined con optional chaining (?.) o verificaciones explícitas antes de llamar métodos.",
    },
  },
  {
    slug: "indexerror",
    language: "python",
    related: ["keyerror", "valueerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `items = ["apple", "banana", "cherry"]
print(items[5])`,
        output: `Traceback (most recent call last):
  File "app.py", line 2, in <module>
    print(items[5])
IndexError: list index out of range`,
        fixCode: `items = ["apple", "banana", "cherry"]

# Check length before accessing
if len(items) > 5:
    print(items[5])
else:
    print("Index out of range")

# Or use a safe helper
last = items[-1]  # last element is always safe if list is non-empty`,
      },
    ],
    en: {
      name: "IndexError",
      definition:
        "An IndexError is raised in Python when you try to access a list (or other sequence) using an index that is out of bounds. The index you used is either too large or too small for the length of the sequence.",
      causes: [
        "Accessing an index greater than or equal to the length of the list.",
        "Using a negative index that goes further back than the start of the list.",
        "Iterating off-by-one errors when building indices manually.",
        "Assuming a list has elements when it might be empty.",
      ],
      fix: "Check the length of the list before accessing an index with len(). Use negative indexing (-1 for last element) only when the list is guaranteed to be non-empty. When iterating, prefer for item in list over manual index arithmetic.",
    },
    es: {
      name: "IndexError",
      definition:
        "Un IndexError se lanza en Python cuando intentas acceder a una lista (u otra secuencia) usando un índice que está fuera del rango permitido. El índice que usaste es demasiado grande o demasiado pequeño para la longitud de la secuencia.",
      causes: [
        "Acceder a un índice mayor o igual a la longitud de la lista.",
        "Usar un índice negativo que va más allá del inicio de la lista.",
        "Errores de off-by-one al construir índices manualmente.",
        "Asumir que una lista tiene elementos cuando podría estar vacía.",
      ],
      fix: "Verifica la longitud de la lista con len() antes de acceder a un índice. Usa indexado negativo (-1 para el último elemento) solo cuando la lista tenga garantizadamente elementos. Al iterar, prefiere for item in lista en lugar de aritmética manual de índices.",
    },
  },
  {
    slug: "attributeerror",
    language: "python",
    related: ["typeerror", "nameerror", "keyerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `class User:
    def __init__(self, name):
        self.name = name

user = User("Alice")
print(user.email)`,
        output: `Traceback (most recent call last):
  File "app.py", line 6, in <module>
    print(user.email)
AttributeError: 'User' object has no attribute 'email'`,
        fixCode: `class User:
    def __init__(self, name, email=None):
        self.name = name
        self.email = email

user = User("Alice", email="alice@example.com")
print(user.email)  # alice@example.com

# Or check first:
print(getattr(user, "email", "not set"))`,
      },
    ],
    en: {
      name: "AttributeError",
      definition:
        "An AttributeError is raised in Python when you try to access or call an attribute (a property or method) that does not exist on an object. This typically means the object is not the type you expected, or the attribute was never defined.",
      causes: [
        "Accessing an attribute that was never defined in __init__ or the class body.",
        "Calling a method that does not exist on that particular type (e.g. .sort() on a tuple).",
        "A variable holds None instead of the expected object.",
        "Typo in the attribute name.",
      ],
      fix: "Use hasattr(obj, 'attr') or getattr(obj, 'attr', default) to check safely. Make sure all attributes are initialized in __init__. If the variable might be None, add a None check before accessing any attributes.",
    },
    es: {
      name: "AttributeError",
      definition:
        "Un AttributeError se lanza en Python cuando intentas acceder o llamar a un atributo (una propiedad o método) que no existe en un objeto. Generalmente significa que el objeto no es del tipo esperado, o que el atributo nunca fue definido.",
      causes: [
        "Acceder a un atributo que nunca fue definido en __init__ o en el cuerpo de la clase.",
        "Llamar a un método que no existe en ese tipo particular (por ejemplo .sort() sobre una tupla).",
        "Una variable contiene None en lugar del objeto esperado.",
        "Error tipográfico en el nombre del atributo.",
      ],
      fix: "Usa hasattr(obj, 'attr') o getattr(obj, 'attr', default) para verificar de forma segura. Asegúrate de que todos los atributos estén inicializados en __init__. Si la variable podría ser None, agrega una verificación de None antes de acceder a cualquier atributo.",
    },
  },
  {
    slug: "nameerror",
    language: "python",
    related: ["attributeerror", "importerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `def greet():
    print(message)

greet()`,
        output: `Traceback (most recent call last):
  File "app.py", line 4, in <module>
    greet()
  File "app.py", line 2, in greet
    print(message)
NameError: name 'message' is not defined`,
        fixCode: `message = "Hello, world!"

def greet():
    print(message)

greet()  # Hello, world!`,
      },
    ],
    en: {
      name: "NameError",
      definition:
        "A NameError is raised in Python when you try to use a variable or function name that has not been defined in the current scope. Python looks up the name in local, enclosing, global, and built-in scopes and cannot find it.",
      causes: [
        "Using a variable before assigning a value to it.",
        "Typo in the variable or function name.",
        "Trying to use a name that is only defined inside a function from outside it.",
        "Forgetting to import a module before using its contents.",
      ],
      fix: "Define the variable before using it. Double-check the spelling of every name. If a variable is defined inside a function, pass it as an argument or return it rather than accessing it from the outer scope. Use an IDE or linter to catch undefined names early.",
    },
    es: {
      name: "NameError",
      definition:
        "Un NameError se lanza en Python cuando intentas usar el nombre de una variable o función que no ha sido definida en el scope actual. Python busca el nombre en los scopes local, de cierre, global y de builtins y no lo encuentra.",
      causes: [
        "Usar una variable antes de asignarle un valor.",
        "Error tipográfico en el nombre de la variable o función.",
        "Intentar usar un nombre que solo está definido dentro de una función desde fuera de ella.",
        "Olvidar importar un módulo antes de usar su contenido.",
      ],
      fix: "Define la variable antes de usarla. Verifica la ortografía de cada nombre. Si una variable está definida dentro de una función, pásala como argumento o retórnala en vez de acceder a ella desde el scope externo. Usa un IDE o linter para detectar nombres no definidos rápidamente.",
    },
  },
  {
    slug: "valueerror",
    language: "python",
    related: ["typeerror", "indexerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `number = int("hello")
print(number)`,
        output: `Traceback (most recent call last):
  File "app.py", line 1, in <module>
    number = int("hello")
ValueError: invalid literal for int() with base 10: 'hello'`,
        fixCode: `raw = "hello"

try:
    number = int(raw)
except ValueError:
    print(f"'{raw}' is not a valid number")
    number = 0

print(number)  # 0`,
      },
    ],
    en: {
      name: "ValueError",
      definition:
        "A ValueError is raised in Python when a function receives an argument of the correct type but with an inappropriate value. The type is right, but the actual content or number does not make sense for that operation.",
      causes: [
        "Passing a non-numeric string to int() or float().",
        "Providing a value outside the valid range for an operation (e.g. math.sqrt(-1)).",
        "Unpacking a sequence into the wrong number of variables.",
        "Passing an empty string where a non-empty string is required.",
      ],
      fix: "Validate input values before passing them to functions that have strict requirements. Use try/except ValueError to handle user input gracefully. Check documentation for valid value ranges when calling math or conversion functions.",
    },
    es: {
      name: "ValueError",
      definition:
        "Un ValueError se lanza en Python cuando una función recibe un argumento del tipo correcto pero con un valor inapropiado. El tipo es correcto, pero el contenido o número real no tiene sentido para esa operación.",
      causes: [
        "Pasar un string no numérico a int() o float().",
        "Proporcionar un valor fuera del rango válido para una operación (por ejemplo math.sqrt(-1)).",
        "Desempaquetar una secuencia en una cantidad incorrecta de variables.",
        "Pasar un string vacío donde se requiere uno no vacío.",
      ],
      fix: "Valida los valores de entrada antes de pasarlos a funciones con requisitos estrictos. Usa try/except ValueError para manejar la entrada del usuario con gracia. Consulta la documentación para conocer los rangos de valores válidos al llamar funciones matemáticas o de conversión.",
    },
  },
  {
    slug: "syntaxerror",
    language: "both",
    related: ["indentationerror", "nameerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `def greet(name)
    print("Hello", name)`,
        output: `  File "app.py", line 1
    def greet(name)
                   ^
SyntaxError: expected ':'`,
        fixCode: `def greet(name):
    print("Hello", name)

greet("Alice")  # Hello Alice`,
      },
      {
        programmingLanguage: "javascript",
        triggerCode: `function greet(name) {
  console.log("Hello" name);
}`,
        output: `SyntaxError: Unexpected identifier 'name'`,
        fixCode: `function greet(name) {
  console.log("Hello", name);
}

greet("Alice");  // Hello Alice`,
      },
    ],
    en: {
      name: "SyntaxError",
      definition:
        "A SyntaxError means the interpreter or compiler cannot parse your code because it violates the grammar rules of the language. The code is not written in a way the language understands, so it cannot even start running.",
      causes: [
        "Missing colon at the end of a def, if, for, or while statement (Python).",
        "Missing or mismatched parentheses, brackets, or braces.",
        "Using a reserved keyword as a variable name.",
        "Forgetting a comma between arguments or items in a list.",
      ],
      fix: "Read the error message: it points to the line and character where the parser got confused. The actual mistake is often one line above. Use an editor with syntax highlighting and linting to catch these issues before running.",
    },
    es: {
      name: "SyntaxError",
      definition:
        "Un SyntaxError significa que el intérprete o compilador no puede analizar tu código porque viola las reglas gramaticales del lenguaje. El código no está escrito de una forma que el lenguaje entienda, por lo que no puede ni comenzar a ejecutarse.",
      causes: [
        "Faltan dos puntos al final de una sentencia def, if, for o while (Python).",
        "Paréntesis, corchetes o llaves sin cerrar o mal emparejados.",
        "Usar una palabra reservada como nombre de variable.",
        "Olvidar una coma entre argumentos o elementos de una lista.",
      ],
      fix: "Lee el mensaje de error: apunta a la línea y carácter donde el parser se confundió. El error real suele estar una línea más arriba. Usa un editor con resaltado de sintaxis y linting para detectar estos problemas antes de ejecutar.",
    },
  },
  {
    slug: "indentationerror",
    language: "python",
    related: ["syntaxerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `def calculate(x):
    result = x * 2
  return result`,
        output: `  File "app.py", line 3
    return result
IndentationError: unindent does not match any outer indentation level`,
        fixCode: `def calculate(x):
    result = x * 2
    return result

print(calculate(5))  # 10`,
      },
    ],
    en: {
      name: "IndentationError",
      definition:
        "An IndentationError is a specific form of SyntaxError raised in Python when the indentation of a block of code does not follow the expected pattern. Python uses indentation to define code blocks, so inconsistent spaces or tabs cause this error.",
      causes: [
        "Mixing tabs and spaces for indentation in the same file.",
        "Using a different number of spaces for a line that should be at the same level.",
        "Accidentally removing or adding a space when editing code.",
        "Copying code from another source that uses a different indentation style.",
      ],
      fix: "Configure your editor to use spaces only (4 spaces per indent level is the Python convention). Enable 'show whitespace' in your editor to spot mixed tabs and spaces. Run your linter or formatter (such as ruff or black) to auto-fix indentation.",
    },
    es: {
      name: "IndentationError",
      definition:
        "Un IndentationError es una forma específica de SyntaxError que Python lanza cuando la indentación de un bloque de código no sigue el patrón esperado. Python usa la indentación para definir bloques de código, por lo que espacios o tabulaciones inconsistentes causan este error.",
      causes: [
        "Mezclar tabulaciones y espacios para indentar en el mismo archivo.",
        "Usar una cantidad diferente de espacios para una línea que debería estar al mismo nivel.",
        "Agregar o eliminar un espacio accidentalmente al editar código.",
        "Copiar código de otra fuente que usa un estilo de indentación diferente.",
      ],
      fix: "Configura tu editor para usar solo espacios (4 espacios por nivel de indentación es la convención de Python). Activa 'mostrar espacios en blanco' en tu editor para detectar tabulaciones y espacios mezclados. Ejecuta tu linter o formateador (como ruff o black) para corregir la indentación automáticamente.",
    },
  },
  {
    slug: "importerror",
    language: "python",
    related: ["nameerror", "attributeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `from myutils import helper_function

result = helper_function("data")`,
        output: `Traceback (most recent call last):
  File "app.py", line 1, in <module>
    from myutils import helper_function
ImportError: cannot import name 'helper_function' from 'myutils'`,
        fixCode: `# Check what is actually exported from myutils
# Option 1: import the module and check available names
import myutils
print(dir(myutils))

# Option 2: use the correct name
from myutils import process_data  # use the actual function name`,
      },
    ],
    en: {
      name: "ImportError",
      definition:
        "An ImportError is raised in Python when an import statement fails. This can mean the module itself does not exist, or the specific name you are trying to import from the module is not found inside it.",
      causes: [
        "The module is not installed in the current Python environment.",
        "Typo in the module name or the imported name.",
        "Importing a name that does not exist or was renamed in a newer version.",
        "Circular imports where module A imports B and B imports A.",
      ],
      fix: "Install the missing package with pip install <package>. Check the module's documentation or source to verify the exact names it exports. Use a virtual environment to avoid version conflicts. For circular imports, restructure to extract shared code into a third module.",
    },
    es: {
      name: "ImportError",
      definition:
        "Un ImportError se lanza en Python cuando una sentencia import falla. Puede significar que el módulo en sí no existe, o que el nombre específico que intentas importar no se encuentra dentro del módulo.",
      causes: [
        "El módulo no está instalado en el entorno Python actual.",
        "Error tipográfico en el nombre del módulo o del nombre importado.",
        "Importar un nombre que no existe o fue renombrado en una versión más nueva.",
        "Importaciones circulares donde el módulo A importa B y B importa A.",
      ],
      fix: "Instala el paquete faltante con pip install <paquete>. Verifica la documentación o el código fuente del módulo para confirmar los nombres exactos que exporta. Usa un entorno virtual para evitar conflictos de versiones. Para importaciones circulares, reestructura el código extrayendo el código compartido a un tercer módulo.",
    },
  },
  {
    slug: "zerodivisionerror",
    language: "python",
    related: ["valueerror", "typeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `total = 100
count = 0
average = total / count
print(average)`,
        output: `Traceback (most recent call last):
  File "app.py", line 3, in <module>
    average = total / count
ZeroDivisionError: division by zero`,
        fixCode: `total = 100
count = 0

if count != 0:
    average = total / count
else:
    average = 0  # or None, or raise a custom error

print(average)  # 0`,
      },
    ],
    en: {
      name: "ZeroDivisionError",
      definition:
        "A ZeroDivisionError is raised in Python when you attempt to divide a number by zero. Division by zero is mathematically undefined, so Python raises this error rather than returning a result.",
      causes: [
        "The denominator variable is zero, often due to empty data (e.g. dividing by a count when no items exist).",
        "User input that evaluates to zero is passed directly to a division operation.",
        "An intermediate calculation produces zero unexpectedly.",
        "Using the modulo operator (%) with a zero divisor.",
      ],
      fix: "Always check that the divisor is not zero before dividing. Use a guard (if divisor != 0) or wrap the division in a try/except ZeroDivisionError block. In data processing, decide what the correct fallback value should be (0, None, or a custom sentinel).",
    },
    es: {
      name: "ZeroDivisionError",
      definition:
        "Un ZeroDivisionError se lanza en Python cuando intentas dividir un número por cero. La división por cero está matemáticamente indefinida, por lo que Python lanza este error en lugar de devolver un resultado.",
      causes: [
        "La variable del denominador es cero, frecuentemente por datos vacíos (por ejemplo dividir por un conteo cuando no hay elementos).",
        "Una entrada del usuario que resulta en cero se pasa directamente a una operación de división.",
        "Un cálculo intermedio produce cero de forma inesperada.",
        "Usar el operador módulo (%) con un divisor cero.",
      ],
      fix: "Siempre verifica que el divisor no sea cero antes de dividir. Usa una guardia (if divisor != 0) o envuelve la división en un bloque try/except ZeroDivisionError. En procesamiento de datos, decide cuál debe ser el valor alternativo correcto (0, None, o un centinela personalizado).",
    },
  },
  {
    slug: "referenceerror",
    language: "javascript",
    related: ["typeerror", "null-is-not-an-object"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `console.log(counter);
let counter = 0;`,
        output: `ReferenceError: Cannot access 'counter' before initialization`,
        fixCode: `let counter = 0;
console.log(counter);  // 0

// With var (no ReferenceError but bad practice):
// console.log(count);  // undefined (hoisted)
// var count = 0;`,
      },
    ],
    en: {
      name: "ReferenceError",
      definition:
        "A ReferenceError is thrown in JavaScript when you try to use a variable that has not been declared, or when you access a let or const variable before it has been initialized. This is often caused by the temporal dead zone of let/const declarations.",
      causes: [
        "Accessing a let or const variable before its declaration line (temporal dead zone).",
        "Typo in the variable name that does not match any declared variable.",
        "Using a variable in a scope where it was not declared.",
        "Forgetting to declare a variable with let, const, or var.",
      ],
      fix: "Declare all variables with let or const at the top of the scope where they are used. Avoid relying on var hoisting. Use a linter (ESLint with no-use-before-define) to catch temporal dead zone issues at development time.",
    },
    es: {
      name: "ReferenceError",
      definition:
        "Un ReferenceError se lanza en JavaScript cuando intentas usar una variable que no ha sido declarada, o cuando accedes a una variable let o const antes de que haya sido inicializada. Esto frecuentemente es causado por la zona muerta temporal (temporal dead zone) de las declaraciones let/const.",
      causes: [
        "Acceder a una variable let o const antes de su línea de declaración (zona muerta temporal).",
        "Error tipográfico en el nombre de la variable que no coincide con ninguna variable declarada.",
        "Usar una variable en un scope donde no fue declarada.",
        "Olvidar declarar una variable con let, const o var.",
      ],
      fix: "Declara todas las variables con let o const al comienzo del scope donde se usan. Evita depender del hoisting de var. Usa un linter (ESLint con no-use-before-define) para detectar problemas de zona muerta temporal durante el desarrollo.",
    },
  },
  {
    slug: "rangeerror",
    language: "javascript",
    related: ["typeerror", "referenceerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const items = new Array(-1);`,
        output: `RangeError: Invalid array length`,
        fixCode: `// Use a non-negative length
const items = new Array(5);
console.log(items.length);  // 5

// Or initialize with values:
const filled = Array.from({ length: 5 }, (_, i) => i);
console.log(filled);  // [0, 1, 2, 3, 4]`,
      },
    ],
    en: {
      name: "RangeError",
      definition:
        "A RangeError is thrown in JavaScript when a value is not within the set or range of allowed values for a particular operation. It is most commonly seen when creating arrays with invalid lengths or when calling a recursive function too deeply.",
      causes: [
        "Passing a negative number or a non-integer to the Array constructor.",
        "Exceeding the maximum call stack size with deeply recursive functions.",
        "Calling toFixed(), toPrecision(), or toExponential() with out-of-range digits.",
        "Setting String.prototype.repeat() with a negative or non-finite count.",
      ],
      fix: "Validate the values you pass to built-in functions before calling them. For recursion, add a base case and verify the input reduces toward that base case. Use iterative solutions instead of recursive ones for very large inputs.",
    },
    es: {
      name: "RangeError",
      definition:
        "Un RangeError se lanza en JavaScript cuando un valor no está dentro del conjunto o rango de valores permitidos para una operación determinada. Se ve más comúnmente al crear arrays con longitudes inválidas o al llamar funciones recursivas demasiado profundamente.",
      causes: [
        "Pasar un número negativo o no entero al constructor Array.",
        "Superar el tamaño máximo del call stack con funciones recursivas profundas.",
        "Llamar a toFixed(), toPrecision() o toExponential() con cantidad de dígitos fuera de rango.",
        "Usar String.prototype.repeat() con un conteo negativo o no finito.",
      ],
      fix: "Valida los valores que pasas a las funciones integradas antes de llamarlas. Para la recursión, agrega un caso base y verifica que la entrada se reduzca hacia ese caso base. Usa soluciones iterativas en lugar de recursivas para entradas muy grandes.",
    },
  },
  {
    slug: "null-is-not-an-object",
    language: "javascript",
    related: ["typeerror", "referenceerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const button = document.getElementById("submit");
button.addEventListener("click", () => {
  console.log("clicked");
});`,
        output: `TypeError: null is not an object (evaluating 'button.addEventListener')`,
        fixCode: `const button = document.getElementById("submit");

// Guard against null before calling methods
if (button) {
  button.addEventListener("click", () => {
    console.log("clicked");
  });
}

// Or with optional chaining:
button?.addEventListener("click", () => {
  console.log("clicked");
});`,
      },
    ],
    en: {
      name: "null is not an object",
      definition:
        "This error appears in JavaScript (especially in Safari and React Native) when you try to access a property or call a method on a value that is null. It is a specific form of TypeError. The most common scenario is querying a DOM element that does not exist yet.",
      causes: [
        "Calling document.getElementById() or querySelector() for an element that is not in the DOM at that moment.",
        "A variable that should hold an object reference was never assigned or was explicitly set to null.",
        "Accessing a property on the result of an API call before the data has loaded.",
        "Running DOM queries in a script that executes before the page has fully rendered.",
      ],
      fix: "Always check if the result of a DOM query is not null before calling methods on it. Use optional chaining (?.) as a concise guard. For API data, use conditional rendering or loading states. Move script tags to the end of the body or use DOMContentLoaded to ensure the DOM is ready.",
    },
    es: {
      name: "null is not an object",
      definition:
        "Este error aparece en JavaScript (especialmente en Safari y React Native) cuando intentas acceder a una propiedad o llamar a un método sobre un valor que es null. Es una forma específica de TypeError. El escenario más común es consultar un elemento del DOM que no existe todavía.",
      causes: [
        "Llamar a document.getElementById() o querySelector() para un elemento que no está en el DOM en ese momento.",
        "Una variable que debería contener una referencia a un objeto nunca fue asignada o fue establecida explícitamente a null.",
        "Acceder a una propiedad en el resultado de una llamada a una API antes de que los datos hayan cargado.",
        "Ejecutar consultas del DOM en un script que se ejecuta antes de que la página haya renderizado completamente.",
      ],
      fix: "Siempre verifica que el resultado de una consulta al DOM no sea null antes de llamar métodos sobre él. Usa optional chaining (?.) como guardia concisa. Para datos de APIs, usa renderizado condicional o estados de carga. Mueve las etiquetas script al final del body o usa DOMContentLoaded para asegurarte de que el DOM esté listo.",
    },
  },
  {
    slug: "recursionerror",
    language: "python",
    related: ["valueerror", "zerodivisionerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `def factorial(n):
    return n * factorial(n - 1)  # missing base case

print(factorial(5))`,
        output: `Traceback (most recent call last):
  File "app.py", line 4, in <module>
    print(factorial(5))
  File "app.py", line 2, in factorial
    return n * factorial(n - 1)
  [Previous line repeated 996 more times]
RecursionError: maximum recursion depth exceeded`,
        fixCode: `def factorial(n):
    if n <= 1:          # base case stops the recursion
        return 1
    return n * factorial(n - 1)

print(factorial(5))  # 120`,
      },
    ],
    en: {
      name: "RecursionError",
      definition:
        "A RecursionError is raised in Python when a recursive function exceeds the maximum call stack depth, which defaults to 1000 frames. Python tracks each function call on the stack, and when that limit is hit the interpreter stops execution to prevent a stack overflow.",
      causes: [
        "A recursive function is missing its base case, causing infinite recursion.",
        "The base case exists but the input never reaches it due to a logic error.",
        "Legitimate deep recursion on large inputs that genuinely exceeds the default limit.",
        "Mutually recursive functions that call each other in a cycle without terminating.",
      ],
      fix: "Add or fix the base case so every recursive call moves closer to termination. For large inputs, convert the algorithm to an iterative loop. If deep recursion is genuinely required, you can temporarily increase the limit with sys.setrecursionlimit(), but this is a last resort.",
    },
    es: {
      name: "RecursionError",
      definition:
        "Un RecursionError se lanza en Python cuando una función recursiva supera la profundidad máxima del call stack, que por defecto es 1000 marcos. Python registra cada llamada de función en el stack y, cuando se alcanza ese límite, el intérprete detiene la ejecución para prevenir un desbordamiento de pila.",
      causes: [
        "Una función recursiva no tiene caso base, lo que causa recursión infinita.",
        "El caso base existe, pero la entrada nunca lo alcanza por un error lógico.",
        "Recursión profunda legítima sobre entradas grandes que genuinamente supera el límite por defecto.",
        "Funciones mutuamente recursivas que se llaman entre sí en un ciclo sin terminar.",
      ],
      fix: "Agrega o corrige el caso base para que cada llamada recursiva se acerque a la terminación. Para entradas grandes, convierte el algoritmo a un bucle iterativo. Si la recursión profunda es genuinamente necesaria, puedes aumentar el límite temporalmente con sys.setrecursionlimit(), pero esto es un último recurso.",
    },
  },
  {
    slug: "filenotfounderror",
    language: "python",
    related: ["importerror", "attributeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `with open("config.json") as f:
    data = f.read()`,
        output: `Traceback (most recent call last):
  File "app.py", line 1, in <module>
    with open("config.json") as f:
FileNotFoundError: [Errno 2] No such file or directory: 'config.json'`,
        fixCode: `from pathlib import Path

config_path = Path("config.json")

if config_path.exists():
    with config_path.open() as f:
        data = f.read()
else:
    print("Config file not found, using defaults")
    data = "{}"`,
      },
    ],
    en: {
      name: "FileNotFoundError",
      definition:
        "A FileNotFoundError is raised in Python when the interpreter tries to open or access a file that does not exist at the given path. It is a subclass of OSError and is the most common file-system error you will encounter.",
      causes: [
        "The file path is relative and the working directory is not what you expect when the script runs.",
        "A typo or incorrect path separator in the file path string.",
        "The file was deleted, moved, or never created before the script ran.",
        "The path points to a directory, not a file.",
      ],
      fix: "Use pathlib.Path and check .exists() before opening. Print or log the resolved absolute path with Path.resolve() to confirm you are looking in the right place. When bundling scripts, use __file__ to build paths relative to the script's own location rather than the current working directory.",
    },
    es: {
      name: "FileNotFoundError",
      definition:
        "Un FileNotFoundError se lanza en Python cuando el intérprete intenta abrir o acceder a un archivo que no existe en la ruta indicada. Es una subclase de OSError y es el error de sistema de archivos más común que encontrarás.",
      causes: [
        "La ruta del archivo es relativa y el directorio de trabajo no es el esperado cuando el script se ejecuta.",
        "Un error tipográfico o separador de ruta incorrecto en la cadena de la ruta.",
        "El archivo fue eliminado, movido o nunca se creó antes de que el script se ejecutara.",
        "La ruta apunta a un directorio, no a un archivo.",
      ],
      fix: "Usa pathlib.Path y verifica .exists() antes de abrir el archivo. Imprime o registra la ruta absoluta resuelta con Path.resolve() para confirmar que estás buscando en el lugar correcto. Al empaquetar scripts, usa __file__ para construir rutas relativas a la ubicación del propio script en lugar del directorio de trabajo actual.",
    },
  },
  {
    slug: "modulenotfounderror",
    language: "python",
    related: ["importerror", "nameerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `import pandas as pd

df = pd.read_csv("data.csv")`,
        output: `Traceback (most recent call last):
  File "app.py", line 1, in <module>
    import pandas as pd
ModuleNotFoundError: No module named 'pandas'`,
        fixCode: `# Install the missing package first:
# pip install pandas

import pandas as pd

df = pd.read_csv("data.csv")
print(df.head())`,
      },
    ],
    en: {
      name: "ModuleNotFoundError",
      definition:
        "A ModuleNotFoundError is a subclass of ImportError raised when Python cannot locate a module at all. Unlike ImportError (which can also fire when a specific name inside a module is missing), this error means the entire module was not found on sys.path.",
      causes: [
        "The package is not installed in the active virtual environment.",
        "The script is running in a different Python environment than the one where the package was installed.",
        "A typo in the module name.",
        "A local file has the same name as a standard library module, shadowing it.",
      ],
      fix: "Activate the correct virtual environment and run pip install <package>. Verify which Python interpreter is active with python --version and which pip you are using with pip --version. Check for naming conflicts between your local files and standard library modules.",
    },
    es: {
      name: "ModuleNotFoundError",
      definition:
        "Un ModuleNotFoundError es una subclase de ImportError que se lanza cuando Python no puede localizar un módulo en absoluto. A diferencia de ImportError (que también puede dispararse cuando falta un nombre específico dentro de un módulo), este error significa que el módulo completo no fue encontrado en sys.path.",
      causes: [
        "El paquete no está instalado en el entorno virtual activo.",
        "El script se está ejecutando en un entorno Python diferente al que tiene el paquete instalado.",
        "Un error tipográfico en el nombre del módulo.",
        "Un archivo local tiene el mismo nombre que un módulo de la biblioteca estándar, solapándolo.",
      ],
      fix: "Activa el entorno virtual correcto y ejecuta pip install <paquete>. Verifica qué intérprete Python está activo con python --version y qué pip estás usando con pip --version. Comprueba si hay conflictos de nombres entre tus archivos locales y módulos de la biblioteca estándar.",
    },
  },
  {
    slug: "unicodedecodeerror",
    language: "python",
    related: ["valueerror", "typeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `with open("report.csv") as f:
    content = f.read()`,
        output: `Traceback (most recent call last):
  File "app.py", line 2, in <module>
    content = f.read()
UnicodeDecodeError: 'utf-8' codec can't decode byte 0xe9 in position 42: invalid continuation byte`,
        fixCode: `# Specify the correct encoding, or use errors='replace' as a fallback
with open("report.csv", encoding="latin-1") as f:
    content = f.read()

# If encoding is unknown, detect it first:
# pip install chardet
import chardet
raw = open("report.csv", "rb").read()
detected = chardet.detect(raw)
print(detected["encoding"])  # e.g. 'ISO-8859-1'`,
      },
    ],
    en: {
      name: "UnicodeDecodeError",
      definition:
        "A UnicodeDecodeError is raised when Python tries to decode a sequence of bytes into a string using a given encoding (such as UTF-8) but encounters bytes that are not valid for that encoding. This is common when reading files saved with a different character set.",
      causes: [
        "Opening a file that was saved with Latin-1 or Windows-1252 encoding while Python defaults to UTF-8.",
        "Reading a binary file (image, PDF, executable) as if it were plain text.",
        "A file that mixes encodings, for example an otherwise UTF-8 file with a few legacy-encoded characters.",
        "Network data or database content containing raw bytes outside the ASCII range.",
      ],
      fix: "Always specify the encoding explicitly when opening files: open('file.txt', encoding='utf-8'). If the encoding is unknown, use the chardet library to detect it. Pass errors='replace' or errors='ignore' as a last resort when data loss is acceptable.",
    },
    es: {
      name: "UnicodeDecodeError",
      definition:
        "Un UnicodeDecodeError se lanza cuando Python intenta decodificar una secuencia de bytes en un string usando una codificación determinada (como UTF-8) pero encuentra bytes que no son válidos para esa codificación. Es común al leer archivos guardados con un conjunto de caracteres diferente.",
      causes: [
        "Abrir un archivo guardado con codificación Latin-1 o Windows-1252 cuando Python usa UTF-8 por defecto.",
        "Leer un archivo binario (imagen, PDF, ejecutable) como si fuera texto plano.",
        "Un archivo que mezcla codificaciones, por ejemplo un archivo UTF-8 con algunos caracteres codificados en un sistema legado.",
        "Datos de red o contenido de base de datos que contienen bytes fuera del rango ASCII.",
      ],
      fix: "Especifica siempre la codificación explícitamente al abrir archivos: open('archivo.txt', encoding='utf-8'). Si la codificación es desconocida, usa la librería chardet para detectarla. Pasa errors='replace' o errors='ignore' como último recurso cuando la pérdida de datos es aceptable.",
    },
  },
  {
    slug: "assertionerror",
    language: "python",
    related: ["valueerror", "typeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `def divide(a, b):
    assert b != 0, "Divisor must not be zero"
    return a / b

print(divide(10, 0))`,
        output: `Traceback (most recent call last):
  File "app.py", line 5, in <module>
    print(divide(10, 0))
  File "app.py", line 2, in divide
    assert b != 0, "Divisor must not be zero"
AssertionError: Divisor must not be zero`,
        fixCode: `def divide(a: float, b: float) -> float:
    if b == 0:
        raise ValueError("Divisor must not be zero")
    return a / b

try:
    print(divide(10, 0))
except ValueError as e:
    print(f"Error: {e}")`,
      },
    ],
    en: {
      name: "AssertionError",
      definition:
        "An AssertionError is raised when an assert statement's condition evaluates to False. assert statements are meant for internal sanity checks during development, not for input validation in production code. They can be globally disabled by running Python with the -O flag.",
      causes: [
        "An assert condition that fails because the program reached an unexpected state.",
        "Using assert to validate user input or external data instead of raising a proper exception.",
        "A test assertion failing, for example in pytest when the actual value does not match the expected value.",
        "Running code that was written with assumptions that no longer hold after a refactor.",
      ],
      fix: "In production code, replace assert with explicit if checks that raise ValueError or TypeError. Reserve assert for internal invariants and test code. When you see this error in tests, read the assertion message to understand what value was expected versus what was received.",
    },
    es: {
      name: "AssertionError",
      definition:
        "Un AssertionError se lanza cuando la condición de una sentencia assert se evalúa como False. Las sentencias assert están pensadas para verificaciones internas de cordura durante el desarrollo, no para validar entradas en código de producción. Pueden deshabilitarse globalmente ejecutando Python con el flag -O.",
      causes: [
        "Una condición assert que falla porque el programa alcanzó un estado inesperado.",
        "Usar assert para validar entradas del usuario o datos externos en lugar de lanzar una excepción adecuada.",
        "Una aserción de test que falla, por ejemplo en pytest cuando el valor real no coincide con el esperado.",
        "Ejecutar código escrito con suposiciones que ya no se cumplen después de una refactorización.",
      ],
      fix: "En código de producción, reemplaza assert con comprobaciones if explícitas que lancen ValueError o TypeError. Reserva assert para invariantes internas y código de tests. Cuando veas este error en tests, lee el mensaje de la aserción para entender qué valor se esperaba frente a lo que se recibió.",
    },
  },
  {
    slug: "notimplementederror",
    language: "python",
    related: ["attributeerror", "typeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `class Animal:
    def speak(self):
        raise NotImplementedError("Subclasses must implement speak()")

class Dog(Animal):
    pass  # forgot to implement speak()

dog = Dog()
dog.speak()`,
        output: `Traceback (most recent call last):
  File "app.py", line 9, in <module>
    dog.speak()
NotImplementedError: Subclasses must implement speak()`,
        fixCode: `class Animal:
    def speak(self) -> str:
        raise NotImplementedError("Subclasses must implement speak()")

class Dog(Animal):
    def speak(self) -> str:
        return "Woof!"

dog = Dog()
print(dog.speak())  # Woof!`,
      },
    ],
    en: {
      name: "NotImplementedError",
      definition:
        "A NotImplementedError is raised deliberately by a developer to signal that a method or function has not been implemented yet. It is commonly used in abstract base classes to enforce that all subclasses provide their own implementation of a required method.",
      causes: [
        "A subclass inherits from a base class but forgets to override a method that raises NotImplementedError.",
        "Calling a stub method that was added as a placeholder during development.",
        "Attempting to use an abstract interface method directly instead of through a concrete subclass.",
        "A third-party library method that is documented as requiring a subclass implementation.",
      ],
      fix: "Implement the required method in your subclass. Search for every raise NotImplementedError in the base class you are extending to know which methods you must override. Consider using Python's abc module (ABC and @abstractmethod) to get an earlier, clearer error at class instantiation time rather than at call time.",
    },
    es: {
      name: "NotImplementedError",
      definition:
        "Un NotImplementedError es lanzado deliberadamente por un desarrollador para indicar que un método o función aún no ha sido implementado. Se usa comúnmente en clases base abstractas para forzar que todas las subclases proporcionen su propia implementación de un método requerido.",
      causes: [
        "Una subclase hereda de una clase base pero olvida sobreescribir un método que lanza NotImplementedError.",
        "Llamar a un método stub que fue agregado como marcador de posición durante el desarrollo.",
        "Intentar usar un método de interfaz abstracta directamente en lugar de hacerlo a través de una subclase concreta.",
        "Un método de una librería de terceros que está documentado como que requiere implementación en una subclase.",
      ],
      fix: "Implementa el método requerido en tu subclase. Busca cada raise NotImplementedError en la clase base que estás extendiendo para saber qué métodos debes sobreescribir. Considera usar el módulo abc de Python (ABC y @abstractmethod) para obtener un error más temprano y claro al instanciar la clase en lugar de al llamar el método.",
    },
  },
  {
    slug: "connectionerror",
    language: "python",
    related: ["importerror", "typeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `import requests

response = requests.get("http://localhost:8080/api/health")
print(response.status_code)`,
        output: `Traceback (most recent call last):
  ...
requests.exceptions.ConnectionError: HTTPConnectionPool(host='localhost', port=8080):
Max retries exceeded with url: /api/health
(Caused by NewConnectionError: Failed to establish a new connection:
[Errno 111] Connection refused)`,
        fixCode: `import requests
from requests.exceptions import ConnectionError as RequestsConnectionError

try:
    response = requests.get("http://localhost:8080/api/health", timeout=5)
    print(response.status_code)
except RequestsConnectionError:
    print("Service is unavailable. Check that it is running.")`,
      },
    ],
    en: {
      name: "ConnectionError",
      definition:
        "A ConnectionError is raised in Python when a network operation fails to establish or maintain a connection. In the standard library it is a base class for network-related OSError subclasses. The requests library re-uses this name for HTTP connection failures.",
      causes: [
        "The target server is not running or is not reachable at the specified host and port.",
        "A firewall or network policy is blocking the connection.",
        "The URL has a typo, wrong port, or incorrect protocol (http vs https).",
        "The connection was established but dropped unexpectedly mid-request due to a timeout or server restart.",
      ],
      fix: "Verify the target service is running and reachable (try curl or ping). Always set a timeout when making network requests to avoid hanging indefinitely. Wrap network calls in try/except and implement a retry strategy with exponential backoff for transient failures.",
    },
    es: {
      name: "ConnectionError",
      definition:
        "Un ConnectionError se lanza en Python cuando una operación de red falla al establecer o mantener una conexión. En la biblioteca estándar es una clase base para subclases de OSError relacionadas con la red. La librería requests reutiliza este nombre para fallos de conexión HTTP.",
      causes: [
        "El servidor de destino no está en ejecución o no es accesible en el host y puerto especificados.",
        "Un firewall o política de red está bloqueando la conexión.",
        "La URL tiene un error tipográfico, puerto incorrecto o protocolo equivocado (http vs https).",
        "La conexión se estableció pero se interrumpió inesperadamente a mitad de la solicitud por un timeout o reinicio del servidor.",
      ],
      fix: "Verifica que el servicio de destino esté en ejecución y sea accesible (intenta con curl o ping). Establece siempre un timeout al hacer solicitudes de red para evitar bloqueos indefinidos. Envuelve las llamadas de red en try/except e implementa una estrategia de reintento con retroceso exponencial para fallos transitorios.",
    },
  },
  {
    slug: "stopiteration",
    language: "python",
    related: ["valueerror", "indexerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `numbers = iter([1, 2, 3])

print(next(numbers))  # 1
print(next(numbers))  # 2
print(next(numbers))  # 3
print(next(numbers))  # iterator is exhausted`,
        output: `1
2
3
Traceback (most recent call last):
  File "app.py", line 6, in <module>
    print(next(numbers))
StopIteration`,
        fixCode: `numbers = iter([1, 2, 3])

# Use a default value to avoid the exception
value = next(numbers, None)
while value is not None:
    print(value)
    value = next(numbers, None)

# Or simply iterate with a for loop:
for n in [1, 2, 3]:
    print(n)`,
      },
    ],
    en: {
      name: "StopIteration",
      definition:
        "StopIteration is raised by an iterator's __next__() method to signal that there are no more items to produce. It is the normal termination signal for iterators and is automatically caught by for loops, but it will propagate as an error if you call next() manually without a default.",
      causes: [
        "Calling next() on an iterator that has already been fully consumed.",
        "Using next() inside a generator function, which causes the generator itself to stop.",
        "Manually iterating with next() instead of using a for loop, without providing a default value.",
        "Consuming a generator or iterator in one place and then trying to iterate it again (iterators cannot be rewound).",
      ],
      fix: "Pass a default value as the second argument to next(): next(it, None). Use for loops instead of manual next() calls for straightforward iteration. If you need to iterate an iterator multiple times, convert it to a list first with list(iterator).",
    },
    es: {
      name: "StopIteration",
      definition:
        "StopIteration es lanzado por el método __next__() de un iterador para indicar que no hay más elementos que producir. Es la señal de terminación normal para los iteradores y es capturada automáticamente por los bucles for, pero se propagará como error si llamas a next() manualmente sin un valor por defecto.",
      causes: [
        "Llamar a next() sobre un iterador que ya fue completamente consumido.",
        "Usar next() dentro de una función generadora, lo que hace que el propio generador se detenga.",
        "Iterar manualmente con next() en lugar de usar un bucle for, sin proporcionar un valor por defecto.",
        "Consumir un generador o iterador en un lugar e intentar iterarlo de nuevo (los iteradores no se pueden rebobinar).",
      ],
      fix: "Pasa un valor por defecto como segundo argumento a next(): next(it, None). Usa bucles for en lugar de llamadas manuales a next() para iteraciones simples. Si necesitas iterar un iterador varias veces, conviértelo primero a lista con list(iterador).",
    },
  },
  {
    slug: "cannot-read-property-of-undefined",
    language: "javascript",
    related: ["null-is-not-an-object", "typeerror", "referenceerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const user = undefined;
console.log(user.name);`,
        output: `TypeError: Cannot read properties of undefined (reading 'name')`,
        fixCode: `const user = undefined;

// Option 1: guard with a check
if (user !== undefined && user !== null) {
  console.log(user.name);
}

// Option 2: optional chaining
console.log(user?.name);  // undefined, no error`,
      },
    ],
    en: {
      name: "Cannot read properties of undefined",
      definition:
        "This error is thrown in JavaScript when you try to access a property on a value that is undefined. undefined has no properties, so any property access on it immediately throws a TypeError. It is one of the most frequent runtime errors in JavaScript codebases.",
      causes: [
        "A function returns undefined (implicitly or explicitly) and the caller accesses a property on the return value without checking.",
        "An array index that is out of bounds returns undefined, and then a property is accessed on it.",
        "An API response or async operation has not resolved yet and the variable is still undefined.",
        "A destructured variable that was not present in the source object defaults to undefined.",
      ],
      fix: "Use optional chaining (?.) to safely access nested properties without throwing. Add null or undefined checks before accessing properties when you cannot guarantee a value exists. Enable TypeScript strict mode to catch these issues at compile time.",
    },
    es: {
      name: "Cannot read properties of undefined",
      definition:
        "Este error se lanza en JavaScript cuando intentas acceder a una propiedad sobre un valor que es undefined. undefined no tiene propiedades, por lo que cualquier acceso a una propiedad sobre él lanza inmediatamente un TypeError. Es uno de los errores en tiempo de ejecución más frecuentes en proyectos JavaScript.",
      causes: [
        "Una función devuelve undefined (implícita o explícitamente) y quien la llama accede a una propiedad del valor de retorno sin verificarlo.",
        "Un índice de array fuera de rango devuelve undefined, y luego se accede a una propiedad sobre él.",
        "Una respuesta de API u operación asíncrona aún no se ha resuelto y la variable sigue siendo undefined.",
        "Una variable desestructurada que no estaba presente en el objeto fuente toma el valor undefined por defecto.",
      ],
      fix: "Usa optional chaining (?.) para acceder de forma segura a propiedades anidadas sin lanzar errores. Agrega verificaciones de null o undefined antes de acceder a propiedades cuando no puedes garantizar que el valor exista. Activa el modo estricto de TypeScript para detectar estos problemas en tiempo de compilación.",
    },
  },
  {
    slug: "is-not-a-function",
    language: "javascript",
    related: ["typeerror", "referenceerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const config = {
  port: 3000,
};

config.start();`,
        output: `TypeError: config.start is not a function`,
        fixCode: `const config = {
  port: 3000,
  start() {
    console.log(\`Server starting on port \${this.port}\`);
  },
};

config.start();  // Server starting on port 3000`,
      },
    ],
    en: {
      name: "X is not a function",
      definition:
        "This TypeError is thrown in JavaScript when you attempt to call a value as a function, but that value is not a function. The 'X' in the message is the name or expression that was called. It typically means a property that should be a function is undefined, null, or a different type.",
      causes: [
        "Calling a method that does not exist on an object (the property is undefined).",
        "A variable was reassigned from a function to a non-function value before the call.",
        "Forgetting to require or import a module and calling a property on the undefined result.",
        "Accidentally overwriting a built-in method such as Array.prototype.map with a non-function value.",
      ],
      fix: "Log the value before calling it to confirm it is actually a function: console.log(typeof myValue). Check for typos in method names. If the method comes from an external source (API response, configuration), validate its type before calling it.",
    },
    es: {
      name: "X is not a function",
      definition:
        "Este TypeError se lanza en JavaScript cuando intentas llamar a un valor como si fuera una función, pero ese valor no es una función. La 'X' en el mensaje es el nombre o expresión que fue llamado. Generalmente significa que una propiedad que debería ser una función es undefined, null, o de un tipo diferente.",
      causes: [
        "Llamar a un método que no existe en un objeto (la propiedad es undefined).",
        "Una variable fue reasignada de una función a un valor que no es función antes de la llamada.",
        "Olvidar importar un módulo y llamar a una propiedad sobre el resultado undefined.",
        "Sobreescribir accidentalmente un método integrado como Array.prototype.map con un valor que no es función.",
      ],
      fix: "Registra el valor antes de llamarlo para confirmar que realmente es una función: console.log(typeof miValor). Verifica errores tipográficos en los nombres de los métodos. Si el método proviene de una fuente externa (respuesta de API, configuración), valida su tipo antes de llamarlo.",
    },
  },
  {
    slug: "maximum-call-stack-size-exceeded",
    language: "javascript",
    related: ["referenceerror", "rangeerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function countDown(n) {
  console.log(n);
  countDown(n - 1);  // no base case
}

countDown(5);`,
        output: `5
4
3
2
1
0
-1
...
RangeError: Maximum call stack size exceeded`,
        fixCode: `function countDown(n) {
  if (n < 0) return;   // base case stops recursion
  console.log(n);
  countDown(n - 1);
}

countDown(5);`,
      },
    ],
    en: {
      name: "Maximum call stack size exceeded",
      definition:
        "This RangeError is thrown in JavaScript when the call stack overflows because too many function calls are nested without returning. Each function call adds a frame to the stack, and the engine imposes a limit to prevent uncontrolled memory growth.",
      causes: [
        "A recursive function that lacks a base case and calls itself indefinitely.",
        "Two functions that call each other in a cycle with no exit condition.",
        "An event handler that accidentally re-triggers the same event, causing an infinite loop of calls.",
        "Deeply nested promise chains or synchronous callbacks that build up frames.",
      ],
      fix: "Add a base case to every recursive function and verify that every execution path eventually reaches it. Convert deep recursion to an iterative loop with an explicit stack data structure. Use setTimeout or queueMicrotask to break synchronous call chains and yield control back to the engine.",
    },
    es: {
      name: "Maximum call stack size exceeded",
      definition:
        "Este RangeError se lanza en JavaScript cuando el call stack se desborda porque demasiadas llamadas de función están anidadas sin retornar. Cada llamada de función agrega un marco al stack, y el motor impone un límite para prevenir un crecimiento descontrolado de la memoria.",
      causes: [
        "Una función recursiva que no tiene caso base y se llama a sí misma indefinidamente.",
        "Dos funciones que se llaman mutuamente en un ciclo sin condición de salida.",
        "Un manejador de eventos que reacciva accidentalmente el mismo evento, causando un bucle infinito de llamadas.",
        "Cadenas de promesas o callbacks síncronos muy anidados que acumulan marcos.",
      ],
      fix: "Agrega un caso base a cada función recursiva y verifica que cada ruta de ejecución eventualmente lo alcance. Convierte la recursión profunda a un bucle iterativo con una estructura de datos de pila explícita. Usa setTimeout o queueMicrotask para romper cadenas de llamadas síncronas y ceder el control de vuelta al motor.",
    },
  },
  {
    slug: "unexpected-end-of-json-input",
    language: "javascript",
    related: ["syntaxerror", "typeerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const raw = "";   // empty string from a failed fetch
const data = JSON.parse(raw);
console.log(data);`,
        output: `SyntaxError: Unexpected end of JSON input`,
        fixCode: `const raw = "";

try {
  const data = JSON.parse(raw);
  console.log(data);
} catch (err) {
  if (err instanceof SyntaxError) {
    console.error("Invalid JSON received:", raw);
  }
}`,
      },
    ],
    en: {
      name: "SyntaxError: Unexpected end of JSON input",
      definition:
        "This SyntaxError is thrown by JSON.parse() when the string it receives is not valid JSON. 'Unexpected end of input' specifically means the string was cut off before the JSON structure was complete, or the string was empty.",
      causes: [
        "Parsing an empty string, for example from a failed fetch that returned no body.",
        "A network response was truncated before it was fully received.",
        "A file or database field that stores JSON was accidentally saved as empty or partially written.",
        "String concatenation or interpolation produced a malformed JSON string.",
      ],
      fix: "Validate the string before parsing: check that it is non-empty and wrap JSON.parse() in a try/catch. When fetching JSON from an API, use response.json() instead of manually parsing response.text(), as it handles the Content-Type and empty-body cases more gracefully.",
    },
    es: {
      name: "SyntaxError: Unexpected end of JSON input",
      definition:
        "Este SyntaxError es lanzado por JSON.parse() cuando la cadena que recibe no es JSON válido. 'Unexpected end of input' específicamente significa que la cadena fue cortada antes de que la estructura JSON estuviera completa, o que la cadena estaba vacía.",
      causes: [
        "Parsear una cadena vacía, por ejemplo de un fetch fallido que no devolvió cuerpo.",
        "Una respuesta de red fue truncada antes de ser recibida completamente.",
        "Un archivo o campo de base de datos que almacena JSON fue guardado accidentalmente vacío o escrito parcialmente.",
        "La concatenación o interpolación de cadenas produjo una cadena JSON malformada.",
      ],
      fix: "Valida la cadena antes de parsearla: verifica que no esté vacía y envuelve JSON.parse() en un try/catch. Al obtener JSON de una API, usa response.json() en lugar de parsear manualmente response.text(), ya que maneja el Content-Type y los casos de cuerpo vacío de forma más elegante.",
    },
  },
  {
    slug: "unhandled-promise-rejection",
    language: "javascript",
    related: ["typeerror", "referenceerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `async function fetchUser(id) {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}

// Called without catch: rejection is unhandled
fetchUser(999);`,
        output: `UnhandledPromiseRejection: Error: HTTP 404`,
        fixCode: `async function fetchUser(id) {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  return res.json();
}

// Always handle the rejection
fetchUser(999).catch((err) => {
  console.error("Failed to fetch user:", err.message);
});`,
      },
    ],
    en: {
      name: "UnhandledPromiseRejection",
      definition:
        "An UnhandledPromiseRejection occurs when a Promise is rejected but no .catch() handler or try/catch inside an async function catches the error. In Node.js it will crash the process by default in recent versions. In browsers it fires the unhandledrejection event.",
      causes: [
        "Calling an async function without awaiting it or attaching a .catch() handler.",
        "An awaited call throws inside an async function that has no surrounding try/catch.",
        "A Promise chain that throws in a .then() callback but the chain has no .catch() at the end.",
        "Forgetting to return a Promise from a function, leaving a floating promise in a chain.",
      ],
      fix: "Always attach a .catch() to every Promise chain, or use try/catch inside async functions. Set up a global handler (process.on('unhandledRejection', ...) in Node.js or window.addEventListener('unhandledrejection', ...) in the browser) as a safety net to log unexpected rejections. Never leave a floating promise that discards its result.",
    },
    es: {
      name: "UnhandledPromiseRejection",
      definition:
        "Un UnhandledPromiseRejection ocurre cuando una Promise es rechazada pero ningún manejador .catch() o try/catch dentro de una función async captura el error. En Node.js, por defecto en versiones recientes, termina el proceso. En navegadores, dispara el evento unhandledrejection.",
      causes: [
        "Llamar a una función async sin esperarla ni adjuntarle un manejador .catch().",
        "Una llamada awaited lanza un error dentro de una función async que no tiene un try/catch envolvente.",
        "Una cadena de Promises que lanza un error en un callback .then() pero la cadena no tiene .catch() al final.",
        "Olvidar retornar una Promise desde una función, dejando una promesa flotante en una cadena.",
      ],
      fix: "Siempre adjunta un .catch() a cada cadena de Promises, o usa try/catch dentro de funciones async. Configura un manejador global (process.on('unhandledRejection', ...) en Node.js o window.addEventListener('unhandledrejection', ...) en el navegador) como red de seguridad para registrar rechazos inesperados. Nunca dejes una promesa flotante que descarte su resultado.",
    },
  },
  {
    slug: "too-many-re-renders",
    language: "javascript",
    related: ["maximum-call-stack-size-exceeded", "typeerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  // calling setState directly during render triggers infinite re-renders
  setCount(count + 1);
  return <div>{count}</div>;
}`,
        output: `Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.`,
        fixCode: `import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  // Move state updates into an event handler, not directly in the render body
  return (
    <div>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}`,
      },
      {
        programmingLanguage: "javascript",
        triggerCode: `import { useState } from "react";

function Toggle() {
  const [open, setOpen] = useState(false);
  // passing the result of setOpen instead of a callback
  return <button onClick={setOpen(true)}>Open</button>;
}`,
        output: `Error: Too many re-renders. React limits the number of renders to prevent an infinite loop.`,
        fixCode: `import { useState } from "react";

function Toggle() {
  const [open, setOpen] = useState(false);
  // wrap in an arrow function so it only fires on click
  return <button onClick={() => setOpen(true)}>Open</button>;
}`,
      },
    ],
    en: {
      name: "Too many re-renders",
      definition:
        "This error is thrown by React when a component enters an infinite rendering loop. React detects this by counting renders and stopping execution after a threshold. It is always caused by a state update that is triggered unconditionally during the render phase itself.",
      causes: [
        "Calling a state setter (e.g. setState) directly in the component body instead of inside an event handler or useEffect.",
        "Passing a function call as an event handler prop (e.g. onClick={handleClick()}) instead of a function reference (onClick={handleClick}).",
        "A useEffect with a dependency array that changes on every render, causing the effect to fire repeatedly.",
        "Deriving new object or array values inside render and passing them as dependencies to useEffect or useMemo without memoization.",
      ],
      fix: "Move all state updates into event handlers or useEffect. When passing handlers to event props, always pass a function reference or an arrow function, never a function call. Use the React DevTools Profiler to identify which component is re-rendering excessively.",
    },
    es: {
      name: "Too many re-renders",
      definition:
        "Este error es lanzado por React cuando un componente entra en un bucle de renderizado infinito. React lo detecta contando los renders y deteniendo la ejecución después de un umbral. Siempre es causado por una actualización de estado que se dispara incondicionalmente durante la propia fase de renderizado.",
      causes: [
        "Llamar a un setter de estado (por ejemplo setState) directamente en el cuerpo del componente en lugar de dentro de un manejador de eventos o useEffect.",
        "Pasar una llamada de función como prop de evento (por ejemplo onClick={handleClick()}) en lugar de una referencia a función (onClick={handleClick}).",
        "Un useEffect con un array de dependencias que cambia en cada render, haciendo que el efecto se dispare repetidamente.",
        "Derivar nuevos valores de objeto o array dentro del render y pasarlos como dependencias a useEffect o useMemo sin memorización.",
      ],
      fix: "Mueve todas las actualizaciones de estado a manejadores de eventos o useEffect. Al pasar manejadores a props de eventos, siempre pasa una referencia a función o una arrow function, nunca una llamada de función. Usa el Profiler de React DevTools para identificar qué componente se está rerenderizando en exceso.",
    },
  },
  {
    slug: "each-child-needs-a-key",
    language: "javascript",
    related: ["typeerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function UserList({ users }) {
  return (
    <ul>
      {users.map((user) => (
        <li>{user.name}</li>
      ))}
    </ul>
  );
}`,
        output: `Warning: Each child in a list should have a unique "key" prop.
Check the render method of \`UserList\`.`,
        fixCode: `function UserList({ users }) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}`,
      },
    ],
    en: {
      name: 'Each child in a list should have a unique "key" prop',
      definition:
        "This React warning (which becomes a hard error in some contexts) is shown when you render a list of elements without providing a unique key prop on each element. React uses keys to efficiently reconcile list updates: without them it cannot tell which items changed, were added, or were removed.",
      causes: [
        "Mapping over an array and returning JSX elements without a key prop.",
        "Using an array index as the key when items can be reordered or removed.",
        "Wrapping list items in a Fragment without passing key to the Fragment.",
        "Returning multiple sibling elements from a component used in a list context.",
      ],
      fix: "Add a stable, unique key prop to each element returned inside .map(). Use a record's database ID or a stable unique identifier, not the array index. Array indices cause subtle bugs when the list is reordered or items are removed from the middle.",
    },
    es: {
      name: 'Each child in a list should have a unique "key" prop',
      definition:
        "Esta advertencia de React (que se convierte en error en algunos contextos) aparece cuando renderizas una lista de elementos sin proporcionar una prop key única en cada elemento. React usa las keys para reconciliar eficientemente las actualizaciones de listas: sin ellas no puede determinar qué elementos cambiaron, se agregaron o se eliminaron.",
      causes: [
        "Iterar sobre un array con .map() y retornar elementos JSX sin una prop key.",
        "Usar el índice del array como key cuando los elementos pueden reordenarse o eliminarse.",
        "Envolver elementos de lista en un Fragment sin pasar key al Fragment.",
        "Retornar múltiples elementos hermanos desde un componente usado en un contexto de lista.",
      ],
      fix: "Agrega una prop key estable y única a cada elemento retornado dentro de .map(). Usa el ID de base de datos del registro o un identificador único estable, no el índice del array. Los índices de array causan bugs sutiles cuando la lista se reordena o se eliminan elementos del medio.",
    },
  },
  {
    slug: "enoent",
    language: "javascript",
    related: ["filenotfounderror", "importerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const fs = require("fs");

const content = fs.readFileSync("./config.json", "utf8");
console.log(content);`,
        output: `Error: ENOENT: no such file or directory, open './config.json'
    at Object.openSync (node:fs:601:18)
    at Object.readFileSync (node:fs:469:35)`,
        fixCode: `const fs = require("fs");
const path = require("path");

const configPath = path.join(__dirname, "config.json");

if (!fs.existsSync(configPath)) {
  console.error("config.json not found at", configPath);
  process.exit(1);
}

const content = fs.readFileSync(configPath, "utf8");
console.log(content);`,
      },
    ],
    en: {
      name: "ENOENT: no such file or directory",
      definition:
        "ENOENT is a POSIX error code meaning 'Error NO ENTry'. In Node.js it is thrown whenever a file system operation (read, write, delete, rename) targets a path that does not exist. It is the Node.js equivalent of Python's FileNotFoundError.",
      causes: [
        "The file path is relative and the process's current working directory is not what the developer expected.",
        "The file was never created, was deleted, or was placed in a different directory.",
        "A typo in the file name or path, including wrong case on case-sensitive file systems.",
        "A build step that should generate the file failed silently, leaving the path empty.",
      ],
      fix: "Use path.join(__dirname, 'filename') to build paths relative to the current module rather than the process working directory. Check that the file exists with fs.existsSync() before reading it. When the missing file is generated by a build tool, ensure the build step ran successfully before the Node.js process starts.",
    },
    es: {
      name: "ENOENT: no such file or directory",
      definition:
        "ENOENT es un código de error POSIX que significa 'Error NO ENTry' (sin entrada). En Node.js se lanza cuando una operación del sistema de archivos (leer, escribir, eliminar, renombrar) apunta a una ruta que no existe. Es el equivalente en Node.js de FileNotFoundError de Python.",
      causes: [
        "La ruta del archivo es relativa y el directorio de trabajo del proceso no es el que el desarrollador esperaba.",
        "El archivo nunca fue creado, fue eliminado, o fue colocado en un directorio diferente.",
        "Un error tipográfico en el nombre del archivo o la ruta, incluyendo mayúsculas/minúsculas incorrectas en sistemas de archivos sensibles a ellas.",
        "Un paso de compilación que debería generar el archivo falló silenciosamente, dejando la ruta vacía.",
      ],
      fix: "Usa path.join(__dirname, 'nombrearchivo') para construir rutas relativas al módulo actual en lugar del directorio de trabajo del proceso. Verifica que el archivo exista con fs.existsSync() antes de leerlo. Cuando el archivo faltante es generado por una herramienta de compilación, asegúrate de que el paso de compilación se ejecutó correctamente antes de que el proceso Node.js arranque.",
    },
  },
  {
    slug: "eaddrinuse",
    language: "javascript",
    related: ["enoent"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello");
});

server.listen(3000, () => console.log("Listening on port 3000"));`,
        output: `Error: listen EADDRINUSE: address already in use :::3000
    at Server.setupListenHandle [as _listen2] (node:net:1739:16)`,
        fixCode: `const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.end("Hello");
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    console.error(\`Port \${PORT} is in use. Kill the process or use a different port.\`);
    process.exit(1);
  }
});

server.listen(PORT, () => console.log(\`Listening on port \${PORT}\`));`,
      },
    ],
    en: {
      name: "EADDRINUSE: address already in use",
      definition:
        "EADDRINUSE is thrown in Node.js when a server tries to bind to a port that is already occupied by another process. The operating system only allows one process to listen on a given port at a time.",
      causes: [
        "A previous instance of the same server process did not exit cleanly and is still holding the port.",
        "A different application (a database, another dev server, a proxy) is already listening on that port.",
        "Hot-reload or watch mode restarted the process before the old TCP socket was fully released.",
        "Running multiple test suites or server instances in parallel without assigning different ports.",
      ],
      fix: "Find and kill the process using the port: lsof -i :<port> on macOS/Linux, or netstat -ano | findstr :<port> on Windows. Use an environment variable for the port number so different environments can use different ports. Add an error handler on the server object to fail with a clear message instead of an unhandled crash.",
    },
    es: {
      name: "EADDRINUSE: address already in use",
      definition:
        "EADDRINUSE se lanza en Node.js cuando un servidor intenta vincularse a un puerto que ya está ocupado por otro proceso. El sistema operativo solo permite que un proceso escuche en un puerto dado a la vez.",
      causes: [
        "Una instancia anterior del mismo proceso servidor no terminó correctamente y sigue ocupando el puerto.",
        "Una aplicación diferente (una base de datos, otro servidor de desarrollo, un proxy) ya está escuchando en ese puerto.",
        "El hot-reload o el modo watch reinició el proceso antes de que el socket TCP anterior se liberara completamente.",
        "Ejecutar múltiples conjuntos de tests o instancias de servidor en paralelo sin asignar puertos diferentes.",
      ],
      fix: "Encuentra y elimina el proceso que usa el puerto: lsof -i :<puerto> en macOS/Linux, o netstat -ano | findstr :<puerto> en Windows. Usa una variable de entorno para el número de puerto para que diferentes entornos puedan usar puertos distintos. Agrega un manejador de errores en el objeto servidor para fallar con un mensaje claro en lugar de un crash no manejado.",
    },
  },
  {
    slug: "err-module-not-found",
    language: "javascript",
    related: ["modulenotfounderror", "importerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `// package.json has "type": "module"
import { helper } from "./utils/helper.js";

helper();`,
        output: `Error [ERR_MODULE_NOT_FOUND]: Cannot find module '/project/utils/helper.js'
imported from /project/index.js`,
        fixCode: `// Ensure the file exists at the exact path, including extension
// For ESM imports, the .js extension is required even for TypeScript source
import { helper } from "./utils/helper.js";

helper();

// If using CommonJS:
// const { helper } = require("./utils/helper");`,
      },
    ],
    en: {
      name: "ERR_MODULE_NOT_FOUND",
      definition:
        "ERR_MODULE_NOT_FOUND is thrown by Node.js when it cannot locate a module specified in an import or require() statement. It is the Node.js module-resolution error and covers both missing npm packages and missing local files.",
      causes: [
        "The package is not installed (missing from node_modules), often because npm install was not run after cloning.",
        "A relative import path points to a file that does not exist or uses the wrong path.",
        "In ESM mode, the file extension is omitted from a relative import (Node.js ESM requires explicit extensions).",
        "A package name was renamed or the entry point changed in a major version upgrade.",
      ],
      fix: "Run npm install to ensure all dependencies are present. Verify the exact file path and extension for local imports. In ESM projects, always include the .js extension (even when writing TypeScript, the compiled output is .js). Check the package's changelog if you recently upgraded a dependency.",
    },
    es: {
      name: "ERR_MODULE_NOT_FOUND",
      definition:
        "ERR_MODULE_NOT_FOUND es lanzado por Node.js cuando no puede localizar un módulo especificado en una sentencia import o require(). Es el error de resolución de módulos de Node.js y cubre tanto paquetes npm faltantes como archivos locales ausentes.",
      causes: [
        "El paquete no está instalado (falta en node_modules), frecuentemente porque npm install no se ejecutó después de clonar el repositorio.",
        "Una ruta de importación relativa apunta a un archivo que no existe o usa una ruta incorrecta.",
        "En modo ESM, se omite la extensión del archivo en una importación relativa (Node.js ESM requiere extensiones explícitas).",
        "El nombre de un paquete fue renombrado o el punto de entrada cambió en una actualización de versión mayor.",
      ],
      fix: "Ejecuta npm install para asegurarte de que todas las dependencias estén presentes. Verifica la ruta exacta y la extensión para importaciones locales. En proyectos ESM, incluye siempre la extensión .js (incluso al escribir TypeScript, la salida compilada es .js). Revisa el changelog del paquete si actualizaste recientemente una dependencia.",
    },
  },
  {
    slug: "property-does-not-exist-on-type",
    language: "javascript",
    related: ["typeerror", "attributeerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `interface User {
  id: number;
  name: string;
}

const user: User = { id: 1, name: "Alice" };
console.log(user.email);`,
        output: `error TS2339: Property 'email' does not exist on type 'User'.`,
        fixCode: `interface User {
  id: number;
  name: string;
  email?: string;  // add the property (optional)
}

const user: User = { id: 1, name: "Alice", email: "alice@example.com" };
console.log(user.email);`,
      },
    ],
    en: {
      name: "Property does not exist on type",
      definition:
        "This TypeScript compile error (TS2339) is reported when you try to access a property that is not declared in the type of the variable. TypeScript enforces that every property access is known at compile time, so accessing an undeclared property is an error even if it might exist at runtime.",
      causes: [
        "Accessing a property that was never added to the interface or type definition.",
        "A typo in the property name that does not match any declared field.",
        "Accessing a property on the result of an API call typed as a generic or base type that does not include that property.",
        "A library was upgraded and a property was renamed or removed in the new version.",
      ],
      fix: "Add the missing property to the interface or type definition. If the property is optional, mark it with a question mark (email?: string). Use type assertions (as MyType) sparingly and only when you are certain of the runtime shape. Keep type definitions in sync with API responses using code generation tools.",
    },
    es: {
      name: "Property does not exist on type",
      definition:
        "Este error de compilación de TypeScript (TS2339) se reporta cuando intentas acceder a una propiedad que no está declarada en el tipo de la variable. TypeScript garantiza que cada acceso a propiedad sea conocido en tiempo de compilación, por lo que acceder a una propiedad no declarada es un error aunque pueda existir en tiempo de ejecución.",
      causes: [
        "Acceder a una propiedad que nunca fue agregada a la interfaz o definición de tipo.",
        "Un error tipográfico en el nombre de la propiedad que no coincide con ningún campo declarado.",
        "Acceder a una propiedad en el resultado de una llamada a una API tipada como tipo genérico o base que no incluye esa propiedad.",
        "Una librería fue actualizada y una propiedad fue renombrada o eliminada en la nueva versión.",
      ],
      fix: "Agrega la propiedad faltante a la interfaz o definición de tipo. Si la propiedad es opcional, márcala con un signo de interrogación (email?: string). Usa aserciones de tipo (as MiTipo) con moderación y solo cuando estés seguro de la forma en tiempo de ejecución. Mantén las definiciones de tipo sincronizadas con las respuestas de la API usando herramientas de generación de código.",
    },
  },
  {
    slug: "type-is-not-assignable",
    language: "javascript",
    related: ["typeerror", "property-does-not-exist-on-type"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function greet(name: string): string {
  return "Hello, " + name;
}

const result: number = greet("Alice");`,
        output: `error TS2322: Type 'string' is not assignable to type 'number'.`,
        fixCode: `function greet(name: string): string {
  return "Hello, " + name;
}

const result: string = greet("Alice");
console.log(result);  // Hello, Alice`,
      },
    ],
    en: {
      name: "Type X is not assignable to type Y",
      definition:
        "This TypeScript compile error (TS2322) is reported when you try to assign a value of one type to a variable, parameter, or return type that expects a different, incompatible type. TypeScript's structural type system checks that the shape of the value matches what is expected.",
      causes: [
        "Assigning the return value of a function to a variable declared with an incompatible type.",
        "Passing an argument of the wrong type to a function parameter.",
        "Returning a value from a function whose declared return type does not match.",
        "Narrowing a union type incorrectly, leaving a type branch that does not satisfy the target type.",
      ],
      fix: "Align the type of the value with the type of the target. Change the variable's type annotation, update the function's return type, or convert the value. Avoid using type assertions (as) to silence this error: fix the types instead. Use union types (string | null) when a value can legitimately be one of several types.",
    },
    es: {
      name: "Type X is not assignable to type Y",
      definition:
        "Este error de compilación de TypeScript (TS2322) se reporta cuando intentas asignar un valor de un tipo a una variable, parámetro o tipo de retorno que espera un tipo diferente e incompatible. El sistema de tipos estructural de TypeScript verifica que la forma del valor coincida con lo esperado.",
      causes: [
        "Asignar el valor de retorno de una función a una variable declarada con un tipo incompatible.",
        "Pasar un argumento del tipo incorrecto a un parámetro de función.",
        "Retornar un valor desde una función cuyo tipo de retorno declarado no coincide.",
        "Reducir un tipo unión incorrectamente, dejando una rama de tipo que no satisface el tipo objetivo.",
      ],
      fix: "Alinea el tipo del valor con el tipo del destino. Cambia la anotación de tipo de la variable, actualiza el tipo de retorno de la función, o convierte el valor. Evita usar aserciones de tipo (as) para silenciar este error: corrige los tipos en su lugar. Usa tipos unión (string | null) cuando un valor puede legítimamente ser uno de varios tipos.",
    },
  },
  {
    slug: "object-is-possibly-null",
    language: "javascript",
    related: ["null-is-not-an-object", "typeerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const input = document.querySelector<HTMLInputElement>("#email");
console.log(input.value);`,
        output: `error TS18047: 'input' is possibly 'null'.`,
        fixCode: `const input = document.querySelector<HTMLInputElement>("#email");

// Option 1: narrow with a null check
if (input !== null) {
  console.log(input.value);
}

// Option 2: non-null assertion (only use when you are certain)
const value = input!.value;

// Option 3: optional chaining
console.log(input?.value);`,
      },
    ],
    en: {
      name: "Object is possibly 'null'",
      definition:
        "This TypeScript compile error (TS18047) is reported when you try to access a property or call a method on a value whose type includes null. TypeScript's strict null checks (enabled by strictNullChecks or strict: true) require you to explicitly handle the null case before using the value.",
      causes: [
        "DOM query methods like querySelector() return Element | null, and the null case is not handled before accessing properties.",
        "An optional function parameter or object field that may be null or undefined is used without a guard.",
        "A value from an API or database that can legitimately be null is accessed directly.",
        "A function's return type is T | null and the caller does not check for null before using the result.",
      ],
      fix: "Add an explicit null check (if (value !== null)) before accessing properties. Use optional chaining (?.) for concise safe access. Use the non-null assertion operator (!) only when you are absolutely certain the value cannot be null at runtime, as it bypasses the type check. Enable strictNullChecks in your tsconfig to surface these issues early.",
    },
    es: {
      name: "Object is possibly 'null'",
      definition:
        "Este error de compilación de TypeScript (TS18047) se reporta cuando intentas acceder a una propiedad o llamar a un método sobre un valor cuyo tipo incluye null. Las verificaciones estrictas de null de TypeScript (activadas por strictNullChecks o strict: true) requieren que manejes explícitamente el caso null antes de usar el valor.",
      causes: [
        "Los métodos de consulta del DOM como querySelector() devuelven Element | null, y el caso null no se maneja antes de acceder a las propiedades.",
        "Un parámetro de función opcional o campo de objeto que puede ser null o undefined se usa sin una guardia.",
        "Un valor de una API o base de datos que legítimamente puede ser null se accede directamente.",
        "El tipo de retorno de una función es T | null y quien la llama no verifica null antes de usar el resultado.",
      ],
      fix: "Agrega una verificación explícita de null (if (valor !== null)) antes de acceder a propiedades. Usa optional chaining (?.) para un acceso seguro y conciso. Usa el operador de aserción no-null (!) solo cuando estés absolutamente seguro de que el valor no puede ser null en tiempo de ejecución, ya que omite la verificación de tipos. Activa strictNullChecks en tu tsconfig para detectar estos problemas rápidamente.",
    },
  },
];
