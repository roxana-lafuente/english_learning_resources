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
  {
    slug: "oserror",
    language: "python",
    related: ["filenotfounderror", "permissionerror", "notadirectoryerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `import os
os.rename("old.txt", "new.txt")`,
        output: `OSError: [Errno 2] No such file or directory: 'old.txt' -> 'new.txt'`,
        fixCode: `import os
from pathlib import Path

src = Path("old.txt")
if src.exists():
    src.rename("new.txt")
else:
    print("Source file not found")`,
      },
    ],
    en: {
      name: "OSError",
      definition: "OSError is the base class for operating system-related errors in Python. It is raised when a system call fails, such as file operations, process management, or network I/O. Many specific exceptions like FileNotFoundError and PermissionError are subclasses of OSError.",
      causes: [
        "Attempting to open, rename, or delete a file that does not exist.",
        "Trying to create a directory that already exists.",
        "A disk I/O failure or hardware error occurs.",
        "An invalid file descriptor is used in a low-level system call.",
      ],
      fix: "Wrap OS operations in a try/except OSError block and inspect the errno attribute for the specific error code. Use pathlib for safer, more expressive file operations. Check preconditions (file existence, permissions) before performing the operation.",
    },
    es: {
      name: "OSError",
      definition: "OSError es la clase base para errores relacionados con el sistema operativo en Python. Se lanza cuando falla una llamada al sistema, como operaciones de archivo, gestión de procesos o E/S de red. Muchas excepciones específicas como FileNotFoundError y PermissionError son subclases de OSError.",
      causes: [
        "Intentar abrir, renombrar o eliminar un archivo que no existe.",
        "Tratar de crear un directorio que ya existe.",
        "Un fallo de E/S en disco o error de hardware.",
        "Se usa un descriptor de archivo inválido en una llamada al sistema de bajo nivel.",
      ],
      fix: "Envuelve las operaciones del sistema operativo en un bloque try/except OSError e inspecciona el atributo errno para el código de error específico. Usa pathlib para operaciones de archivo más seguras y expresivas. Verifica las precondiciones (existencia del archivo, permisos) antes de realizar la operación.",
    },
  },
  {
    slug: "permissionerror",
    language: "python",
    related: ["oserror", "filenotfounderror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `with open("/etc/passwd", "w") as f:
    f.write("hacked")`,
        output: `PermissionError: [Errno 13] Permission denied: '/etc/passwd'`,
        fixCode: `import os
from pathlib import Path

target = Path("output.txt")
try:
    target.write_text("data")
except PermissionError as e:
    print(f"Cannot write: {e}")`,
      },
    ],
    en: {
      name: "PermissionError",
      definition: "PermissionError is raised when trying to perform a file or directory operation without the required permissions. It is a subclass of OSError with errno set to EACCES or EPERM. This typically happens when a non-root process tries to access restricted system files.",
      causes: [
        "Writing to a file owned by another user or root without write permission.",
        "Reading a file with mode 000 or otherwise restricted access.",
        "Trying to bind to a privileged port (below 1024) without elevated rights.",
        "Deleting a file in a directory where the current user lacks write permission.",
      ],
      fix: "Check file permissions with ls -l or Path.stat() before operating. Run the process with appropriate privileges if truly needed. Prefer writing to user-owned directories like the home directory or a temp folder.",
    },
    es: {
      name: "PermissionError",
      definition: "PermissionError se lanza al intentar realizar una operación de archivo o directorio sin los permisos requeridos. Es una subclase de OSError con errno configurado a EACCES o EPERM. Esto ocurre típicamente cuando un proceso sin privilegios intenta acceder a archivos del sistema restringidos.",
      causes: [
        "Escribir en un archivo propiedad de otro usuario o root sin permiso de escritura.",
        "Leer un archivo con modo 000 o acceso restringido.",
        "Intentar enlazarse a un puerto privilegiado (por debajo de 1024) sin derechos elevados.",
        "Eliminar un archivo en un directorio donde el usuario actual no tiene permiso de escritura.",
      ],
      fix: "Verifica los permisos del archivo con ls -l o Path.stat() antes de operar. Ejecuta el proceso con los privilegios apropiados si es realmente necesario. Prefiere escribir en directorios propiedad del usuario, como el directorio home o una carpeta temporal.",
    },
  },
  {
    slug: "eoferror",
    language: "python",
    related: ["valueerror", "keyboardinterrupt"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `# Run this and immediately send EOF (Ctrl+D)
name = input("Enter your name: ")
print(f"Hello, {name}")`,
        output: `Enter your name:
EOFError: EOF when reading a line`,
        fixCode: `try:
    name = input("Enter your name: ")
    print(f"Hello, {name}")
except EOFError:
    print("No input provided, using default")
    name = "Guest"`,
      },
    ],
    en: {
      name: "EOFError",
      definition: "EOFError is raised when the built-in input() function hits the end of a file or stream without reading any data. This commonly happens in scripts that read from stdin when the input stream is closed or redirected from an empty source.",
      causes: [
        "The user presses Ctrl+D (Unix) or Ctrl+Z (Windows) to send EOF during input().",
        "The script reads from stdin but is run with an empty or exhausted pipe.",
        "Automated testing frameworks that don't provide stdin to the process.",
        "Reading past the end of a file-like object passed to input().",
      ],
      fix: "Wrap input() calls in a try/except EOFError block to handle the case gracefully. When processing pipelines, check whether stdin is a terminal with sys.stdin.isatty() before calling input(). Provide default values for non-interactive contexts.",
    },
    es: {
      name: "EOFError",
      definition: "EOFError se lanza cuando la función incorporada input() llega al final de un archivo o flujo sin leer ningún dato. Esto ocurre comúnmente en scripts que leen de stdin cuando el flujo de entrada está cerrado o redirigido desde una fuente vacía.",
      causes: [
        "El usuario presiona Ctrl+D (Unix) o Ctrl+Z (Windows) para enviar EOF durante input().",
        "El script lee de stdin pero se ejecuta con una tubería vacía o agotada.",
        "Frameworks de pruebas automatizadas que no proporcionan stdin al proceso.",
        "Lectura más allá del final de un objeto similar a archivo pasado a input().",
      ],
      fix: "Envuelve las llamadas a input() en un bloque try/except EOFError para manejar el caso correctamente. Al procesar tuberías, verifica si stdin es una terminal con sys.stdin.isatty() antes de llamar a input(). Proporciona valores predeterminados para contextos no interactivos.",
    },
  },
  {
    slug: "unicodeencodeerror",
    language: "python",
    related: ["unicodedecodeerror", "valueerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `text = "Café"
with open("output.txt", "w", encoding="ascii") as f:
    f.write(text)`,
        output: `UnicodeEncodeError: 'ascii' codec can't encode character '\\xe9' in position 3: ordinal not in range(128)`,
        fixCode: `text = "Café"
with open("output.txt", "w", encoding="utf-8") as f:
    f.write(text)`,
      },
    ],
    en: {
      name: "UnicodeEncodeError",
      definition: "UnicodeEncodeError is raised when Python cannot encode a Unicode string into a specified byte encoding. The most common case is trying to write a string containing non-ASCII characters using an ASCII or Latin-1 encoding.",
      causes: [
        "Writing a string with accented or non-Latin characters to a file opened with encoding='ascii'.",
        "Sending Unicode text over a byte stream that expects ASCII.",
        "The terminal or environment has a limited encoding (e.g. CP437 on Windows).",
        "Using str.encode('ascii') on a string that contains characters outside ASCII range.",
      ],
      fix: "Always specify encoding='utf-8' when opening files for writing. Use errors='replace' or errors='ignore' as a last resort when you cannot control the encoding. Set the PYTHONIOENCODING environment variable to utf-8 for terminal output issues.",
    },
    es: {
      name: "UnicodeEncodeError",
      definition: "UnicodeEncodeError se lanza cuando Python no puede codificar una cadena Unicode en una codificación de bytes especificada. El caso más común es intentar escribir una cadena con caracteres no ASCII usando una codificación ASCII o Latin-1.",
      causes: [
        "Escribir una cadena con caracteres acentuados o no latinos en un archivo abierto con encoding='ascii'.",
        "Enviar texto Unicode a través de un flujo de bytes que espera ASCII.",
        "La terminal o el entorno tiene una codificación limitada (ej. CP437 en Windows).",
        "Usar str.encode('ascii') en una cadena que contiene caracteres fuera del rango ASCII.",
      ],
      fix: "Siempre especifica encoding='utf-8' al abrir archivos para escritura. Usa errors='replace' o errors='ignore' como último recurso cuando no puedes controlar la codificación. Establece la variable de entorno PYTHONIOENCODING a utf-8 para problemas de salida en terminal.",
    },
  },
  {
    slug: "runtimeerror",
    language: "python",
    related: ["recursionerror", "stopiteration", "keyerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `d = {"a": 1, "b": 2}
for key in d:
    if key == "a":
        d["c"] = 3`,
        output: `RuntimeError: dictionary changed size during iteration`,
        fixCode: `d = {"a": 1, "b": 2}
to_add = {}
for key in d:
    if key == "a":
        to_add["c"] = 3
d.update(to_add)`,
      },
    ],
    en: {
      name: "RuntimeError",
      definition: "RuntimeError is a catch-all exception for errors that don't fit a more specific category. The most common instance is 'dictionary changed size during iteration', but it also covers thread-related errors and generator issues.",
      causes: [
        "Adding or removing keys from a dictionary while iterating over it.",
        "Calling a coroutine or generator in an invalid state.",
        "Recursive call detected in a context that prohibits recursion.",
        "Using a thread primitive incorrectly, such as releasing an unlocked lock.",
      ],
      fix: "To safely modify a dict during iteration, iterate over a copy (list(d.keys())) or collect changes and apply them after the loop. For other RuntimeErrors, read the message carefully as it describes the specific invalid operation.",
    },
    es: {
      name: "RuntimeError",
      definition: "RuntimeError es una excepción genérica para errores que no encajan en una categoría más específica. La instancia más común es 'dictionary changed size during iteration', pero también cubre errores relacionados con hilos y generadores.",
      causes: [
        "Agregar o eliminar claves de un diccionario mientras se itera sobre él.",
        "Llamar a una corrutina o generador en un estado inválido.",
        "Llamada recursiva detectada en un contexto que prohíbe la recursión.",
        "Usar una primitiva de hilo incorrectamente, como liberar un bloqueo no adquirido.",
      ],
      fix: "Para modificar un dict de forma segura durante la iteración, itera sobre una copia (list(d.keys())) o recopila los cambios y aplícalos después del bucle. Para otros RuntimeErrors, lee el mensaje cuidadosamente ya que describe la operación inválida específica.",
    },
  },
  {
    slug: "keyboardinterrupt",
    language: "python",
    related: ["systemexit", "eoferror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `# User presses Ctrl+C during this loop
import time
while True:
    time.sleep(1)
    print("Running...")`,
        output: `Running...
Running...
^CTraceback (most recent call last):
  File "app.py", line 3, in <module>
KeyboardInterrupt`,
        fixCode: `import time
try:
    while True:
        time.sleep(1)
        print("Running...")
except KeyboardInterrupt:
    print("Stopped by user")`,
      },
    ],
    en: {
      name: "KeyboardInterrupt",
      definition: "KeyboardInterrupt is raised when the user presses Ctrl+C (or the interrupt key) to stop a running program. It is a subclass of BaseException, not Exception, so bare except: clauses will catch it but except Exception: will not.",
      causes: [
        "The user manually interrupts a long-running script with Ctrl+C.",
        "A test runner or process manager sends SIGINT to the process.",
        "An automated script sends an interrupt signal programmatically.",
      ],
      fix: "Catch KeyboardInterrupt explicitly if you need to perform cleanup before exiting. Use a finally block to ensure resources like file handles and network connections are closed regardless of how the program exits. Avoid catching BaseException broadly.",
    },
    es: {
      name: "KeyboardInterrupt",
      definition: "KeyboardInterrupt se lanza cuando el usuario presiona Ctrl+C (o la tecla de interrupción) para detener un programa en ejecución. Es una subclase de BaseException, no de Exception, por lo que las cláusulas except: simples la capturarán pero except Exception: no lo hará.",
      causes: [
        "El usuario interrumpe manualmente un script de larga duración con Ctrl+C.",
        "Un ejecutor de pruebas o gestor de procesos envía SIGINT al proceso.",
        "Un script automatizado envía una señal de interrupción programáticamente.",
      ],
      fix: "Captura KeyboardInterrupt explícitamente si necesitas realizar limpieza antes de salir. Usa un bloque finally para asegurarte de que los recursos como identificadores de archivo y conexiones de red se cierren independientemente de cómo salga el programa. Evita capturar BaseException de forma amplia.",
    },
  },
  {
    slug: "unboundlocalerror",
    language: "python",
    related: ["nameerror", "runtimeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `count = 0

def increment():
    count += 1  # reads count before assigning

increment()`,
        output: `UnboundLocalError: local variable 'count' referenced before assignment`,
        fixCode: `count = 0

def increment():
    global count
    count += 1

increment()
print(count)  # 1`,
      },
    ],
    en: {
      name: "UnboundLocalError",
      definition: "UnboundLocalError is a subclass of NameError raised when a local variable is referenced before it has been assigned a value. Python determines variable scope at compile time: if a name is assigned anywhere in a function, it is treated as local throughout that function.",
      causes: [
        "A variable is assigned inside a function but read before the assignment line is reached.",
        "An augmented assignment (+=, -=) on a name that exists in the enclosing scope but not locally.",
        "A conditional branch assigns the variable only sometimes, but it is read unconditionally.",
        "Using the same name for both a local variable and a parameter in a confusing way.",
      ],
      fix: "Declare the variable with global (for module-level) or nonlocal (for enclosing function scope) before modifying it. Alternatively, pass the value as a parameter and return the new value instead of mutating outer state.",
    },
    es: {
      name: "UnboundLocalError",
      definition: "UnboundLocalError es una subclase de NameError que se lanza cuando se referencia una variable local antes de que se le haya asignado un valor. Python determina el ámbito de la variable en tiempo de compilación: si un nombre se asigna en cualquier parte de una función, se trata como local en toda esa función.",
      causes: [
        "Una variable se asigna dentro de una función pero se lee antes de que se alcance la línea de asignación.",
        "Una asignación aumentada (+=, -=) sobre un nombre que existe en el ámbito envolvente pero no localmente.",
        "Una rama condicional asigna la variable solo a veces, pero se lee incondicionalmente.",
        "Usar el mismo nombre para una variable local y un parámetro de forma confusa.",
      ],
      fix: "Declara la variable con global (para el nivel de módulo) o nonlocal (para el ámbito de función envolvente) antes de modificarla. Alternativamente, pasa el valor como parámetro y devuelve el nuevo valor en lugar de mutar el estado externo.",
    },
  },
  {
    slug: "connectionrefusederror",
    language: "python",
    related: ["connectionerror", "timeouterror", "oserror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `import socket

s = socket.create_connection(("localhost", 9999))`,
        output: `ConnectionRefusedError: [Errno 111] Connection refused`,
        fixCode: `import socket

try:
    s = socket.create_connection(("localhost", 9999))
except ConnectionRefusedError:
    print("Server is not running on port 9999")`,
      },
    ],
    en: {
      name: "ConnectionRefusedError",
      definition: "ConnectionRefusedError is raised when a TCP connection attempt is actively rejected by the target host. This means the host is reachable but no process is listening on the specified port. It is a subclass of ConnectionError and OSError.",
      causes: [
        "The target service (database, web server, etc.) is not running.",
        "The service is running but on a different port than specified.",
        "A firewall is blocking the connection and sending a TCP RST packet.",
        "The server process crashed or has not finished starting up yet.",
      ],
      fix: "Verify the target service is running and listening on the expected port. Implement retry logic with exponential backoff for services that may not be ready immediately. Check firewall rules and ensure the port number in your configuration matches the server.",
    },
    es: {
      name: "ConnectionRefusedError",
      definition: "ConnectionRefusedError se lanza cuando un intento de conexión TCP es rechazado activamente por el host destino. Esto significa que el host es alcanzable pero ningún proceso está escuchando en el puerto especificado. Es una subclase de ConnectionError y OSError.",
      causes: [
        "El servicio destino (base de datos, servidor web, etc.) no está en ejecución.",
        "El servicio está en ejecución pero en un puerto diferente al especificado.",
        "Un firewall bloquea la conexión y envía un paquete TCP RST.",
        "El proceso del servidor se ha bloqueado o aún no ha terminado de iniciarse.",
      ],
      fix: "Verifica que el servicio destino esté en ejecución y escuchando en el puerto esperado. Implementa lógica de reintento con retroceso exponencial para servicios que pueden no estar listos inmediatamente. Comprueba las reglas del firewall y asegúrate de que el número de puerto en tu configuración coincida con el servidor.",
    },
  },
  {
    slug: "timeouterror",
    language: "python",
    related: ["connectionrefusederror", "connectionerror", "oserror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `import socket

s = socket.socket()
s.settimeout(2)
s.connect(("10.255.255.1", 80))  # unreachable host`,
        output: `TimeoutError: timed out`,
        fixCode: `import socket

s = socket.socket()
s.settimeout(5)
try:
    s.connect(("10.255.255.1", 80))
except TimeoutError:
    print("Connection timed out, host unreachable")
finally:
    s.close()`,
      },
    ],
    en: {
      name: "TimeoutError",
      definition: "TimeoutError is raised when a socket or I/O operation exceeds the time limit set by a timeout. It is a subclass of OSError. Many third-party libraries (requests, httpx, asyncio) wrap this as their own timeout exception.",
      causes: [
        "A socket.settimeout() value is exceeded before a connection or read completes.",
        "A remote server is overloaded and doesn't respond within the allowed time.",
        "Network congestion or packet loss causes the operation to stall.",
        "The asyncio.wait_for() timeout fires before the coroutine finishes.",
      ],
      fix: "Always set explicit timeouts on network operations rather than waiting indefinitely. Implement retry logic with exponential backoff for transient timeouts. Distinguish between connection timeouts (server unreachable) and read timeouts (server connected but slow to respond).",
    },
    es: {
      name: "TimeoutError",
      definition: "TimeoutError se lanza cuando una operación de socket o E/S supera el límite de tiempo establecido por un timeout. Es una subclase de OSError. Muchas librerías de terceros (requests, httpx, asyncio) envuelven esto como su propia excepción de timeout.",
      causes: [
        "Se supera un valor de socket.settimeout() antes de que se complete una conexión o lectura.",
        "Un servidor remoto está sobrecargado y no responde dentro del tiempo permitido.",
        "La congestión de red o la pérdida de paquetes hace que la operación se detenga.",
        "El timeout de asyncio.wait_for() se activa antes de que la corrutina termine.",
      ],
      fix: "Siempre establece timeouts explícitos en las operaciones de red en lugar de esperar indefinidamente. Implementa lógica de reintento con retroceso exponencial para timeouts transitorios. Distingue entre timeouts de conexión (servidor inalcanzable) y timeouts de lectura (servidor conectado pero lento en responder).",
    },
  },
  {
    slug: "memoryerror",
    language: "python",
    related: ["runtimeerror", "recursionerror", "overflowerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `# Allocating a huge list that exhausts RAM
data = [0] * (10 ** 10)`,
        output: `MemoryError`,
        fixCode: `# Use a generator instead of materializing the full list
def big_range(n):
    for i in range(n):
        yield 0

for item in big_range(10 ** 10):
    break  # process one at a time`,
      },
    ],
    en: {
      name: "MemoryError",
      definition: "MemoryError is raised when a Python operation cannot allocate enough memory to complete. Unlike most languages, Python raises an exception rather than crashing, giving you a chance to free resources. However, by the time it is raised, the system is usually under extreme pressure.",
      causes: [
        "Creating an enormous list, dict, or string that exceeds available RAM.",
        "Loading a large file entirely into memory instead of streaming it.",
        "A memory leak accumulates objects over time until RAM is exhausted.",
        "Running many processes simultaneously on a machine with limited RAM.",
      ],
      fix: "Use generators and iterators to process data in chunks instead of loading everything at once. For large files, read line by line or use memory-mapped files. Profile memory usage with tracemalloc to find the source of high allocation.",
    },
    es: {
      name: "MemoryError",
      definition: "MemoryError se lanza cuando una operación de Python no puede asignar suficiente memoria para completarse. A diferencia de la mayoría de los lenguajes, Python lanza una excepción en lugar de bloquearse, dándote la oportunidad de liberar recursos. Sin embargo, cuando se lanza, el sistema generalmente está bajo una presión extrema.",
      causes: [
        "Crear una lista, diccionario o cadena enorme que supera la RAM disponible.",
        "Cargar un archivo grande completamente en memoria en lugar de transmitirlo.",
        "Una fuga de memoria acumula objetos con el tiempo hasta agotar la RAM.",
        "Ejecutar muchos procesos simultáneamente en una máquina con RAM limitada.",
      ],
      fix: "Usa generadores e iteradores para procesar datos en fragmentos en lugar de cargar todo a la vez. Para archivos grandes, lee línea por línea o usa archivos mapeados en memoria. Perfila el uso de memoria con tracemalloc para encontrar la fuente de alta asignación.",
    },
  },
  {
    slug: "overflowerror",
    language: "python",
    related: ["memoryerror", "valueerror", "runtimeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `import math
result = math.exp(1000)`,
        output: `OverflowError: math range error`,
        fixCode: `import math
from decimal import Decimal

# Use Python's arbitrary-precision integers or Decimal for big numbers
x = 1000
try:
    result = math.exp(x)
except OverflowError:
    result = Decimal(x).exp()
    print(result)`,
      },
    ],
    en: {
      name: "OverflowError",
      definition: "OverflowError is raised when an arithmetic operation produces a result too large to be represented within the numeric type. Python integers are arbitrary-precision and never overflow, but floats are IEEE 754 doubles and can reach infinity.",
      causes: [
        "Calling math.exp(), math.pow(), or similar functions with very large arguments.",
        "A floating-point computation produces a value larger than sys.float_info.max.",
        "Using C extension code that operates on fixed-width integers.",
        "Integer-to-float conversion of a very large Python integer.",
      ],
      fix: "Use Python's decimal module with sufficient precision for very large or very precise calculations. Check input ranges before passing them to math functions. For integers, Python handles arbitrary precision natively so overflow only affects float operations.",
    },
    es: {
      name: "OverflowError",
      definition: "OverflowError se lanza cuando una operación aritmética produce un resultado demasiado grande para ser representado dentro del tipo numérico. Los enteros de Python son de precisión arbitraria y nunca desbordan, pero los flotantes son doubles IEEE 754 y pueden alcanzar infinito.",
      causes: [
        "Llamar a math.exp(), math.pow() o funciones similares con argumentos muy grandes.",
        "Un cálculo de punto flotante produce un valor mayor que sys.float_info.max.",
        "Usar código de extensión C que opera con enteros de ancho fijo.",
        "Conversión de un entero Python muy grande a float.",
      ],
      fix: "Usa el módulo decimal de Python con suficiente precisión para cálculos muy grandes o muy precisos. Verifica los rangos de entrada antes de pasarlos a funciones matemáticas. Para enteros, Python maneja la precisión arbitraria de forma nativa, por lo que el desbordamiento solo afecta a las operaciones con flotantes.",
    },
  },
  {
    slug: "brokenpiperror",
    language: "python",
    related: ["oserror", "connectionerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `# python script.py | head -1
import sys
for i in range(1000):
    print(i)  # BrokenPipeError after head closes the pipe`,
        output: `BrokenPipeError: [Errno 32] Broken pipe`,
        fixCode: `import sys

try:
    for i in range(1000):
        print(i)
except BrokenPipeError:
    # Reader closed early, that is fine
    sys.stderr.close()`,
      },
    ],
    en: {
      name: "BrokenPipeError",
      definition: "BrokenPipeError is raised when a process tries to write to a pipe whose reading end has been closed. It commonly occurs in Unix pipelines when a downstream command (like head or grep) finishes and closes its stdin before the upstream process is done writing.",
      causes: [
        "Piping output to a command that exits early (e.g. head -1 or less).",
        "A network socket is written to after the remote end has closed the connection.",
        "A subprocess reading from a pipe exits before consuming all output.",
      ],
      fix: "Catch BrokenPipeError around your write operations and exit cleanly. For scripts that write to stdout, closing sys.stderr before exit suppresses the noisy traceback. This is expected behavior in Unix pipelines and is usually not a bug in your code.",
    },
    es: {
      name: "BrokenPipeError",
      definition: "BrokenPipeError se lanza cuando un proceso intenta escribir en una tubería cuyo extremo de lectura ha sido cerrado. Ocurre comúnmente en tuberías Unix cuando un comando descendente (como head o grep) termina y cierra su stdin antes de que el proceso ascendente haya terminado de escribir.",
      causes: [
        "Redirigir la salida a un comando que termina anticipadamente (ej. head -1 o less).",
        "Se escribe en un socket de red después de que el extremo remoto haya cerrado la conexión.",
        "Un subproceso que lee de una tubería sale antes de consumir toda la salida.",
      ],
      fix: "Captura BrokenPipeError alrededor de tus operaciones de escritura y sal limpiamente. Para scripts que escriben en stdout, cerrar sys.stderr antes de salir suprime el traceback ruidoso. Este es un comportamiento esperado en tuberías Unix y generalmente no es un error en tu código.",
    },
  },
  {
    slug: "notadirectoryerror",
    language: "python",
    related: ["oserror", "filenotfounderror", "permissionerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `import os
os.listdir("myfile.txt")  # it's a file, not a directory`,
        output: `NotADirectoryError: [Errno 20] Not a directory: 'myfile.txt'`,
        fixCode: `from pathlib import Path

p = Path("myfile.txt")
if p.is_dir():
    for item in p.iterdir():
        print(item)
else:
    print(f"{p} is not a directory")`,
      },
    ],
    en: {
      name: "NotADirectoryError",
      definition: "NotADirectoryError is raised when a directory operation is attempted on a path that is not a directory. It is a subclass of OSError. This commonly happens when a file path is passed where a directory path is expected.",
      causes: [
        "Calling os.listdir() or Path.iterdir() on a file path.",
        "Using os.chdir() with a path pointing to a file.",
        "A path component in a longer path resolves to a file instead of a directory.",
        "Passing the wrong variable to a function that expects a directory.",
      ],
      fix: "Always validate paths with Path.is_dir() before performing directory operations. Use pathlib for clearer path handling. When building paths dynamically, verify each component to detect unexpected file-vs-directory mismatches early.",
    },
    es: {
      name: "NotADirectoryError",
      definition: "NotADirectoryError se lanza cuando se intenta realizar una operación de directorio en una ruta que no es un directorio. Es una subclase de OSError. Ocurre comúnmente cuando se pasa una ruta de archivo donde se espera una ruta de directorio.",
      causes: [
        "Llamar a os.listdir() o Path.iterdir() en una ruta de archivo.",
        "Usar os.chdir() con una ruta que apunta a un archivo.",
        "Un componente de ruta en una ruta más larga resuelve a un archivo en lugar de un directorio.",
        "Pasar la variable incorrecta a una función que espera un directorio.",
      ],
      fix: "Siempre valida las rutas con Path.is_dir() antes de realizar operaciones de directorio. Usa pathlib para un manejo de rutas más claro. Al construir rutas dinámicamente, verifica cada componente para detectar desajustes inesperados archivo-vs-directorio de forma temprana.",
    },
  },
  {
    slug: "circular-import",
    language: "python",
    related: ["importerror", "modulenotfounderror", "runtimeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `# a.py
from b import greet

def name():
    return "Alice"

# b.py
from a import name

def greet():
    return f"Hello {name()}"`,
        output: `ImportError: cannot import name 'greet' from partially initialized module 'b' (most likely due to a circular import)`,
        fixCode: `# a.py - no import from b at top level
def name():
    return "Alice"

# b.py
def greet():
    from a import name  # local import breaks the cycle
    return f"Hello {name()}"`,
      },
    ],
    en: {
      name: "Circular Import Error",
      definition: "A circular import occurs when module A imports from module B, and module B also imports from module A. When Python first loads A, it starts loading B, which tries to import from A before A has finished initializing, resulting in an ImportError or partially initialized module.",
      causes: [
        "Two modules that depend on each other import each other at the module level.",
        "A utilities module imports from a models module that imports from utilities.",
        "Shared constants or helpers placed in a module that also imports domain logic.",
        "Frameworks with plugin systems where plugins import from the core and the core imports plugins.",
      ],
      fix: "Break the cycle by moving shared code into a third module that neither A nor B imports from. Use local (function-level) imports to defer loading until the functions are called. Restructure your package so dependencies flow in one direction.",
    },
    es: {
      name: "Error de importación circular",
      definition: "Una importación circular ocurre cuando el módulo A importa desde el módulo B, y el módulo B también importa desde el módulo A. Cuando Python carga A por primera vez, comienza a cargar B, que intenta importar desde A antes de que A haya terminado de inicializarse, resultando en un ImportError o módulo parcialmente inicializado.",
      causes: [
        "Dos módulos que dependen entre sí se importan mutuamente a nivel de módulo.",
        "Un módulo de utilidades importa desde un módulo de modelos que importa desde utilidades.",
        "Constantes o helpers compartidos ubicados en un módulo que también importa lógica de dominio.",
        "Frameworks con sistemas de plugins donde los plugins importan del núcleo y el núcleo importa plugins.",
      ],
      fix: "Rompe el ciclo moviendo el código compartido a un tercer módulo del que ni A ni B importen. Usa importaciones locales (a nivel de función) para diferir la carga hasta que se llamen las funciones. Reestructura tu paquete para que las dependencias fluyan en una dirección.",
    },
  },
  {
    slug: "systemexit",
    language: "python",
    related: ["keyboardinterrupt", "runtimeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `import sys

def main():
    sys.exit(1)

try:
    main()
except Exception as e:
    print(f"Caught: {e}")  # never runs`,
        output: `# The process exits with code 1 and nothing is printed.
# SystemExit is NOT a subclass of Exception.`,
        fixCode: `import sys

def main():
    sys.exit(1)

try:
    main()
except SystemExit as e:
    print(f"Exit called with code: {e.code}")
    # Optionally re-raise or handle cleanup here`,
      },
    ],
    en: {
      name: "SystemExit",
      definition: "SystemExit is raised by sys.exit() to signal that the interpreter should terminate. It is a subclass of BaseException, not Exception, so it bypasses most exception handlers. It carries an exit code that the operating system uses to report success or failure.",
      causes: [
        "sys.exit() is called explicitly to terminate the program.",
        "A library or framework calls sys.exit() on an unrecoverable error.",
        "argparse or similar tools call sys.exit(2) when argument parsing fails.",
        "Test runners catch SystemExit to report exit code without actually terminating.",
      ],
      fix: "Catch SystemExit only if you need to perform cleanup or log the exit code. Use a finally block for guaranteed cleanup. If you want to return an error status from a function without exiting, raise a custom exception instead of calling sys.exit().",
    },
    es: {
      name: "SystemExit",
      definition: "SystemExit se lanza por sys.exit() para indicar que el intérprete debe terminar. Es una subclase de BaseException, no de Exception, por lo que evita la mayoría de los manejadores de excepciones. Lleva un código de salida que el sistema operativo usa para reportar éxito o fallo.",
      causes: [
        "sys.exit() se llama explícitamente para terminar el programa.",
        "Una librería o framework llama a sys.exit() en un error irrecuperable.",
        "argparse o herramientas similares llaman a sys.exit(2) cuando falla el análisis de argumentos.",
        "Los ejecutores de pruebas capturan SystemExit para reportar el código de salida sin terminar realmente.",
      ],
      fix: "Captura SystemExit solo si necesitas realizar limpieza o registrar el código de salida. Usa un bloque finally para garantizar la limpieza. Si quieres devolver un estado de error desde una función sin salir, lanza una excepción personalizada en lugar de llamar a sys.exit().",
    },
  },
  {
    slug: "json-decode-error",
    language: "python",
    related: ["valueerror", "unicodedecodeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `import json

data = json.loads("{'key': 'value'}")  # single quotes are not valid JSON`,
        output: `json.decoder.JSONDecodeError: Expecting property name enclosed in double quotes: line 1 column 2 (char 1)`,
        fixCode: `import json

raw = '{"key": "value"}'  # double quotes
try:
    data = json.loads(raw)
    print(data["key"])
except json.JSONDecodeError as e:
    print(f"Invalid JSON at position {e.pos}: {e.msg}")`,
      },
    ],
    en: {
      name: "JSONDecodeError",
      definition: "json.JSONDecodeError is raised when json.loads() or json.load() receives a string that is not valid JSON. It is a subclass of ValueError and includes the position of the syntax error in the input, making it easier to debug malformed payloads.",
      causes: [
        "Using single quotes instead of double quotes (JSON requires double quotes).",
        "Trailing commas in objects or arrays, which are not permitted in JSON.",
        "Receiving an HTML error page or empty string where JSON is expected.",
        "A truncated response from a network request that was not fully received.",
      ],
      fix: "Always validate the raw response before parsing: check that it starts with { or [. Use try/except json.JSONDecodeError to handle malformed input gracefully. Log the raw string when a decode error occurs so you can inspect what was actually received.",
    },
    es: {
      name: "JSONDecodeError",
      definition: "json.JSONDecodeError se lanza cuando json.loads() o json.load() recibe una cadena que no es JSON válido. Es una subclase de ValueError e incluye la posición del error de sintaxis en la entrada, lo que facilita depurar payloads malformados.",
      causes: [
        "Usar comillas simples en lugar de comillas dobles (JSON requiere comillas dobles).",
        "Comas finales en objetos o arrays, que no están permitidas en JSON.",
        "Recibir una página de error HTML o cadena vacía donde se espera JSON.",
        "Una respuesta truncada de una solicitud de red que no se recibió completamente.",
      ],
      fix: "Siempre valida la respuesta cruda antes de parsear: verifica que comience con { o [. Usa try/except json.JSONDecodeError para manejar la entrada malformada de forma correcta. Registra la cadena cruda cuando ocurre un error de decodificación para poder inspeccionar lo que realmente se recibió.",
    },
  },
  {
    slug: "called-process-error",
    language: "python",
    related: ["oserror", "runtimeerror", "timeouterror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `import subprocess
subprocess.run(["git", "push"], check=True)`,
        output: `subprocess.CalledProcessError: Command '['git', 'push']' returned non-zero exit status 1`,
        fixCode: `import subprocess

result = subprocess.run(
    ["git", "push"],
    capture_output=True,
    text=True,
)
if result.returncode != 0:
    print("Push failed:", result.stderr)`,
      },
    ],
    en: {
      name: "CalledProcessError",
      definition: "subprocess.CalledProcessError is raised when a subprocess called with check=True exits with a non-zero return code. It carries the return code, command, and optionally stdout/stderr so you can diagnose what went wrong.",
      causes: [
        "The subprocess command exits with a non-zero status code and check=True is set.",
        "An external tool (git, docker, npm) fails due to a configuration or environment issue.",
        "The command is not found or lacks execute permission.",
        "The subprocess is terminated by a signal (negative return code).",
      ],
      fix: "Use check=False and inspect result.returncode manually for more control. Always set capture_output=True with text=True so you can read stderr on failure. Log the full command, return code, and stderr output to diagnose the root cause.",
    },
    es: {
      name: "CalledProcessError",
      definition: "subprocess.CalledProcessError se lanza cuando un subproceso llamado con check=True sale con un código de retorno distinto de cero. Lleva el código de retorno, el comando y opcionalmente stdout/stderr para que puedas diagnosticar qué salió mal.",
      causes: [
        "El comando del subproceso sale con un código de estado distinto de cero y check=True está configurado.",
        "Una herramienta externa (git, docker, npm) falla debido a un problema de configuración o entorno.",
        "El comando no se encuentra o carece de permiso de ejecución.",
        "El subproceso es terminado por una señal (código de retorno negativo).",
      ],
      fix: "Usa check=False e inspecciona result.returncode manualmente para mayor control. Siempre establece capture_output=True con text=True para poder leer stderr en caso de fallo. Registra el comando completo, el código de retorno y la salida de stderr para diagnosticar la causa raíz.",
    },
  },
  {
    slug: "ssl-certificate-error",
    language: "python",
    related: ["connectionerror", "connectionrefusederror", "timeouterror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `import urllib.request
urllib.request.urlopen("https://expired.badssl.com/")`,
        output: `ssl.SSLCertVerificationError: [SSL: CERTIFICATE_VERIFY_FAILED] certificate verify failed: certificate has expired (_ssl.c:1007)`,
        fixCode: `import requests

# Production: keep verification enabled
response = requests.get("https://api.example.com", timeout=10)

# Development only: disable verification (never in production)
# response = requests.get("https://...", verify=False)`,
      },
    ],
    en: {
      name: "SSLCertVerificationError",
      definition: "ssl.SSLCertVerificationError is raised when Python's SSL layer cannot verify the server's TLS certificate. This can mean the certificate is expired, self-signed, issued by an untrusted authority, or the hostname does not match the certificate.",
      causes: [
        "The server's SSL certificate has expired.",
        "A self-signed certificate is used without adding it to the trusted store.",
        "The system's CA bundle is outdated or missing (common on macOS after Python install).",
        "A corporate proxy performs SSL inspection and presents its own certificate.",
      ],
      fix: "On macOS, run the 'Install Certificates.command' script in your Python installation directory. Update your CA bundle with certifi. If you control the server, renew the expired certificate. Never disable SSL verification in production code.",
    },
    es: {
      name: "SSLCertVerificationError",
      definition: "ssl.SSLCertVerificationError se lanza cuando la capa SSL de Python no puede verificar el certificado TLS del servidor. Esto puede significar que el certificado está vencido, es autofirmado, emitido por una autoridad no confiable o el nombre de host no coincide con el certificado.",
      causes: [
        "El certificado SSL del servidor ha vencido.",
        "Se usa un certificado autofirmado sin agregarlo al almacén de confianza.",
        "El paquete CA del sistema está desactualizado o falta (común en macOS después de instalar Python).",
        "Un proxy corporativo realiza inspección SSL y presenta su propio certificado.",
      ],
      fix: "En macOS, ejecuta el script 'Install Certificates.command' en el directorio de instalación de Python. Actualiza tu paquete CA con certifi. Si controlas el servidor, renueva el certificado vencido. Nunca deshabilites la verificación SSL en código de producción.",
    },
  },
  {
    slug: "re-error",
    language: "python",
    related: ["valueerror", "syntaxerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `import re
re.compile(r"(unclosed group")`,
        output: `re.error: missing ), unterminated subpattern at position 0`,
        fixCode: `import re

try:
    pattern = re.compile(r"(closed group)")
    match = pattern.search("closed group found")
    print(match.group() if match else "no match")
except re.error as e:
    print(f"Invalid regex: {e}")`,
      },
    ],
    en: {
      name: "re.error",
      definition: "re.error is raised when a string passed to a function in the re module is not a valid regular expression. The error message includes the position of the syntax problem in the pattern, making it straightforward to locate and fix.",
      causes: [
        "Unclosed parentheses or brackets in the pattern.",
        "An invalid escape sequence like \\p or \\q that is not a recognized regex token.",
        "A quantifier like * or + applied to nothing (at the start of the pattern).",
        "Unmatched curly braces in a repetition quantifier like {3,.",
      ],
      fix: "Test regex patterns interactively with a tool like regex101.com before embedding them in code. Always wrap re.compile() in a try/except re.error block when the pattern comes from user input. Use raw strings (r'...') to avoid Python string escape conflicts.",
    },
    es: {
      name: "re.error",
      definition: "re.error se lanza cuando una cadena pasada a una función del módulo re no es una expresión regular válida. El mensaje de error incluye la posición del problema de sintaxis en el patrón, lo que facilita localizarlo y corregirlo.",
      causes: [
        "Paréntesis o corchetes sin cerrar en el patrón.",
        "Una secuencia de escape inválida como \\p o \\q que no es un token regex reconocido.",
        "Un cuantificador como * o + aplicado a nada (al inicio del patrón).",
        "Llaves sin cerrar en un cuantificador de repetición como {3,.",
      ],
      fix: "Prueba los patrones regex de forma interactiva con una herramienta como regex101.com antes de incrustarlos en el código. Siempre envuelve re.compile() en un bloque try/except re.error cuando el patrón proviene de la entrada del usuario. Usa cadenas crudas (r'...') para evitar conflictos con escapes de cadenas Python.",
    },
  },
  {
    slug: "dataclass-field-error",
    language: "python",
    related: ["typeerror", "valueerror", "runtimeerror"],
    examples: [
      {
        programmingLanguage: "python",
        triggerCode: `from dataclasses import dataclass

@dataclass
class Config:
    tags: list = []  # mutable default`,
        output: `ValueError: mutable default <class 'list'> for field tags is not allowed: use default_factory`,
        fixCode: `from dataclasses import dataclass, field

@dataclass
class Config:
    tags: list = field(default_factory=list)`,
      },
    ],
    en: {
      name: "Dataclass Mutable Default Error",
      definition: "Python's dataclass decorator raises a ValueError when a field is given a mutable default value (list, dict, set, etc.). If allowed, all instances would share the same object, causing subtle bugs. The fix is to use field(default_factory=...) instead.",
      causes: [
        "A dataclass field is assigned an empty list, dict, or set as a default value.",
        "A custom mutable object is used as a default without wrapping it in default_factory.",
        "Copying a non-dataclass class to a dataclass without updating default values.",
      ],
      fix: "Replace mutable defaults with field(default_factory=list), field(default_factory=dict), etc. For a custom default, use field(default_factory=lambda: MyClass()). This ensures each instance gets its own independent copy of the mutable value.",
    },
    es: {
      name: "Error de campo mutable en dataclass",
      definition: "El decorador dataclass de Python lanza un ValueError cuando un campo recibe un valor predeterminado mutable (lista, diccionario, conjunto, etc.). Si se permitiera, todas las instancias compartirían el mismo objeto, causando bugs sutiles. La solución es usar field(default_factory=...) en su lugar.",
      causes: [
        "Un campo de dataclass recibe una lista, dict o conjunto vacío como valor predeterminado.",
        "Se usa un objeto mutable personalizado como predeterminado sin envolverlo en default_factory.",
        "Copiar una clase que no es dataclass a una dataclass sin actualizar los valores predeterminados.",
      ],
      fix: "Reemplaza los valores predeterminados mutables con field(default_factory=list), field(default_factory=dict), etc. Para un valor predeterminado personalizado, usa field(default_factory=lambda: MyClass()). Esto asegura que cada instancia obtenga su propia copia independiente del valor mutable.",
    },
  },
  {
    slug: "cannot-set-property-of-undefined",
    language: "javascript",
    related: ["cannot-read-property-of-undefined", "null-is-not-an-object", "typeerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `let user;
user.name = "Alice";`,
        output: `TypeError: Cannot set properties of undefined (setting 'name')`,
        fixCode: `let user = {};
user.name = "Alice";
console.log(user.name); // "Alice"`,
      },
    ],
    en: {
      name: "Cannot Set Property of Undefined",
      definition: "This TypeError is thrown when you try to assign a property to a value that is undefined. Unlike reading a property from undefined, writing to it is never silently ignored: it always throws immediately.",
      causes: [
        "A variable is declared but never assigned an object before property assignment.",
        "A function returns undefined when it was expected to return an object.",
        "An async operation has not completed yet and the result is still undefined.",
        "A typo in a variable name references the wrong (undefined) binding.",
      ],
      fix: "Initialize variables to an empty object ({}) or the appropriate default before assigning properties. Use optional chaining (?.) for reading, but remember it does not help for writing. Add null checks or default values when a function might return undefined.",
    },
    es: {
      name: "Cannot Set Property of Undefined",
      definition: "Este TypeError se lanza cuando intentas asignar una propiedad a un valor que es undefined. A diferencia de leer una propiedad de undefined, escribir en él nunca se ignora silenciosamente: siempre lanza inmediatamente.",
      causes: [
        "Una variable se declara pero nunca se asigna a un objeto antes de la asignación de propiedades.",
        "Una función devuelve undefined cuando se esperaba que devolviera un objeto.",
        "Una operación asíncrona aún no ha completado y el resultado sigue siendo undefined.",
        "Un error tipográfico en el nombre de una variable referencia el enlace incorrecto (undefined).",
      ],
      fix: "Inicializa las variables a un objeto vacío ({}) o el valor predeterminado apropiado antes de asignar propiedades. Usa optional chaining (?.) para leer, pero recuerda que no ayuda para escribir. Agrega verificaciones de null o valores predeterminados cuando una función pueda devolver undefined.",
    },
  },
  {
    slug: "assignment-to-constant-variable",
    language: "javascript",
    related: ["typeerror", "ts-readonly-violation"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const MAX_RETRIES = 3;
MAX_RETRIES = 5;`,
        output: `TypeError: Assignment to constant variable.`,
        fixCode: `// Use let if the value needs to change
let maxRetries = 3;
maxRetries = 5;

// Or keep const if the value is truly fixed
const MAX_RETRIES = 3;`,
      },
    ],
    en: {
      name: "Assignment to Constant Variable",
      definition: "This TypeError is thrown at runtime when you attempt to reassign a variable declared with const. const creates a binding that cannot be reassigned after initialization. Note that for objects and arrays, the binding is constant but the contents can still be mutated.",
      causes: [
        "Directly reassigning a const variable with = after its initial declaration.",
        "Using += or ++ on a const variable.",
        "Accidentally declaring a loop counter with const instead of let.",
        "Mistakenly thinking const makes a full deep-freeze of objects.",
      ],
      fix: "Use let for variables whose values will change. Reserve const for values that are truly fixed. Remember that const objects can still have their properties mutated; use Object.freeze() if you need true immutability.",
    },
    es: {
      name: "Assignment to Constant Variable",
      definition: "Este TypeError se lanza en tiempo de ejecución cuando intentas reasignar una variable declarada con const. const crea un enlace que no puede ser reasignado después de la inicialización. Ten en cuenta que para objetos y arrays, el enlace es constante pero el contenido aún puede mutarse.",
      causes: [
        "Reasignar directamente una variable const con = después de su declaración inicial.",
        "Usar += o ++ en una variable const.",
        "Declarar accidentalmente un contador de bucle con const en lugar de let.",
        "Pensar erróneamente que const congela completamente los objetos.",
      ],
      fix: "Usa let para variables cuyos valores cambiarán. Reserva const para valores que son verdaderamente fijos. Recuerda que los objetos const aún pueden tener sus propiedades mutadas; usa Object.freeze() si necesitas verdadera inmutabilidad.",
    },
  },
  {
    slug: "identifier-already-declared",
    language: "javascript",
    related: ["syntaxerror", "assignment-to-constant-variable"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `let count = 0;
let count = 1; // redeclaration in same scope`,
        output: `SyntaxError: Identifier 'count' has already been declared`,
        fixCode: `let count = 0;
count = 1; // reassign, not redeclare`,
      },
    ],
    en: {
      name: "Identifier Already Declared",
      definition: "This SyntaxError is thrown when let or const is used to declare a variable name that already exists in the same scope. Unlike var, which silently allows redeclaration, let and const enforce unique names within a block scope.",
      causes: [
        "Declaring the same variable twice with let or const in the same block.",
        "A variable name collides with a function parameter in the same scope.",
        "Copy-pasting code that introduces a duplicate declaration.",
        "Bundling or transpilation that puts two modules' variable names in the same scope.",
      ],
      fix: "To update an existing variable, use assignment (=) without a declaration keyword. If you need a new variable in a nested scope, wrap it in a block ({}). Rename one of the conflicting variables if they serve different purposes.",
    },
    es: {
      name: "Identifier Already Declared",
      definition: "Este SyntaxError se lanza cuando se usa let o const para declarar un nombre de variable que ya existe en el mismo ámbito. A diferencia de var, que permite silenciosamente la redeclaración, let y const aplican nombres únicos dentro de un ámbito de bloque.",
      causes: [
        "Declarar la misma variable dos veces con let o const en el mismo bloque.",
        "Un nombre de variable colisiona con un parámetro de función en el mismo ámbito.",
        "Copiar y pegar código que introduce una declaración duplicada.",
        "Empaquetado o transpilación que pone los nombres de variables de dos módulos en el mismo ámbito.",
      ],
      fix: "Para actualizar una variable existente, usa la asignación (=) sin una palabra clave de declaración. Si necesitas una nueva variable en un ámbito anidado, envuélvela en un bloque ({}). Renombra una de las variables en conflicto si sirven a diferentes propósitos.",
    },
  },
  {
    slug: "cors-error",
    language: "javascript",
    related: ["fetch-network-error", "unhandled-promise-rejection"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `fetch("https://api.other-domain.com/data")
  .then(res => res.json())
  .then(console.log);`,
        output: `Access to fetch at 'https://api.other-domain.com/data' from origin 'https://myapp.com' has been blocked by CORS policy: No 'Access-Control-Allow-Origin' header is present on the requested resource.`,
        fixCode: `// The fix is on the SERVER, not the client.
// The API must return the header: Access-Control-Allow-Origin: *
// or: Access-Control-Allow-Origin: https://myapp.com

// Client-side workaround: proxy through your own backend
fetch("/api/proxy/data").then(res => res.json()).then(console.log);`,
      },
    ],
    en: {
      name: "CORS Error",
      definition: "A CORS (Cross-Origin Resource Sharing) error occurs when a browser blocks a fetch or XMLHttpRequest to a different origin because the server's response does not include the required Access-Control-Allow-Origin header. This is a browser security feature, not a network failure.",
      causes: [
        "The API server does not include CORS headers in its responses.",
        "The server includes CORS headers but excludes the requesting origin.",
        "A preflight OPTIONS request is not handled by the server.",
        "Credentials (cookies, auth headers) are sent but the server does not allow credentialed requests.",
      ],
      fix: "Configure the API server to return the correct CORS headers. For development, use a proxy (Next.js rewrites, Vite proxy, etc.) to avoid cross-origin requests. Never use browser extensions that disable CORS as a production solution.",
    },
    es: {
      name: "Error CORS",
      definition: "Un error CORS (Cross-Origin Resource Sharing) ocurre cuando un navegador bloquea una solicitud fetch o XMLHttpRequest a un origen diferente porque la respuesta del servidor no incluye el encabezado Access-Control-Allow-Origin requerido. Esta es una función de seguridad del navegador, no un fallo de red.",
      causes: [
        "El servidor API no incluye encabezados CORS en sus respuestas.",
        "El servidor incluye encabezados CORS pero excluye el origen que realiza la solicitud.",
        "El servidor no maneja una solicitud preflight OPTIONS.",
        "Se envían credenciales (cookies, encabezados de autenticación) pero el servidor no permite solicitudes con credenciales.",
      ],
      fix: "Configura el servidor API para devolver los encabezados CORS correctos. Para desarrollo, usa un proxy (Next.js rewrites, Vite proxy, etc.) para evitar solicitudes de origen cruzado. Nunca uses extensiones del navegador que deshabiliten CORS como solución de producción.",
    },
  },
  {
    slug: "invalid-date",
    language: "javascript",
    related: ["nan-in-arithmetic", "typeerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const d = new Date("31/12/2024"); // wrong format
console.log(d.toISOString());`,
        output: `RangeError: Invalid time value`,
        fixCode: `// Use ISO 8601 format: YYYY-MM-DD
const d = new Date("2024-12-31");
console.log(d.toISOString()); // "2024-12-31T00:00:00.000Z"

// Always validate first
function parseDate(str) {
  const d = new Date(str);
  return isNaN(d.getTime()) ? null : d;
}`,
      },
    ],
    en: {
      name: "Invalid Date",
      definition: "An Invalid Date object is silently created when new Date() receives a string it cannot parse. Operations on it return NaN or throw a RangeError. JavaScript's Date constructor is lenient about what it accepts, but the accepted formats vary across browsers.",
      causes: [
        "Passing a date string in DD/MM/YYYY format, which is not reliably parsed.",
        "Passing an empty string or null to new Date().",
        "Using a locale-specific format that the browser does not recognize.",
        "Receiving a date from a user input or API that is malformed.",
      ],
      fix: "Always use ISO 8601 format (YYYY-MM-DD or YYYY-MM-DDTHH:mm:ssZ) for dates. Validate with isNaN(date.getTime()) after construction. Consider using a library like date-fns or Temporal (stage 3) for robust date parsing.",
    },
    es: {
      name: "Invalid Date",
      definition: "Se crea silenciosamente un objeto Invalid Date cuando new Date() recibe una cadena que no puede parsear. Las operaciones sobre él devuelven NaN o lanzan un RangeError. El constructor Date de JavaScript es permisivo con lo que acepta, pero los formatos aceptados varían entre navegadores.",
      causes: [
        "Pasar una cadena de fecha en formato DD/MM/YYYY, que no se parsea de forma confiable.",
        "Pasar una cadena vacía o null a new Date().",
        "Usar un formato específico de localización que el navegador no reconoce.",
        "Recibir una fecha de entrada de usuario o API que está malformada.",
      ],
      fix: "Siempre usa el formato ISO 8601 (YYYY-MM-DD o YYYY-MM-DDTHH:mm:ssZ) para las fechas. Valida con isNaN(date.getTime()) después de la construcción. Considera usar una librería como date-fns o Temporal (etapa 3) para un parseo de fechas robusto.",
    },
  },
  {
    slug: "nan-in-arithmetic",
    language: "javascript",
    related: ["invalid-date", "typeerror", "valueerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const price = parseFloat("$19.99");
const tax = price * 0.2;
console.log(tax); // NaN`,
        output: `NaN`,
        fixCode: `const raw = "$19.99";
const price = parseFloat(raw.replace(/[^0-9.]/g, ""));
if (isNaN(price)) throw new Error(\`Cannot parse price: \${raw}\`);
const tax = price * 0.2;
console.log(tax); // 3.998`,
      },
    ],
    en: {
      name: "NaN in Arithmetic",
      definition: "NaN (Not a Number) is a special IEEE 754 value that propagates silently through calculations. Once a NaN enters a computation, every subsequent result is also NaN. It is produced by invalid numeric operations like parsing non-numeric strings or dividing zero by zero.",
      causes: [
        "Calling parseInt() or parseFloat() on a string that does not begin with a number.",
        "Performing arithmetic on undefined (undefined + 1 === NaN).",
        "Using Math functions with non-numeric input (Math.sqrt(-1)).",
        "An array reduction with no initial value on an empty array.",
      ],
      fix: "Validate numeric input before arithmetic. Use Number.isNaN() (not the global isNaN()) to check for NaN since isNaN('') returns true. Always provide an initial value to Array.reduce(). Strip currency symbols and formatting before parsing money values.",
    },
    es: {
      name: "NaN en aritmética",
      definition: "NaN (Not a Number) es un valor especial IEEE 754 que se propaga silenciosamente a través de los cálculos. Una vez que un NaN entra en un cómputo, cada resultado subsiguiente también es NaN. Se produce por operaciones numéricas inválidas como parsear cadenas no numéricas o dividir cero entre cero.",
      causes: [
        "Llamar a parseInt() o parseFloat() en una cadena que no comienza con un número.",
        "Realizar aritmética sobre undefined (undefined + 1 === NaN).",
        "Usar funciones Math con entrada no numérica (Math.sqrt(-1)).",
        "Una reducción de array sin valor inicial en un array vacío.",
      ],
      fix: "Valida la entrada numérica antes de la aritmética. Usa Number.isNaN() (no el isNaN() global) para verificar NaN ya que isNaN('') devuelve true. Siempre proporciona un valor inicial a Array.reduce(). Elimina símbolos de moneda y formato antes de parsear valores monetarios.",
    },
  },
  {
    slug: "destructuring-undefined",
    language: "javascript",
    related: ["cannot-read-property-of-undefined", "typeerror", "null-is-not-an-object"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function getUser() {
  return undefined;
}
const { name, email } = getUser();`,
        output: `TypeError: Cannot destructure property 'name' of undefined as it is undefined.`,
        fixCode: `function getUser() {
  return undefined;
}
const { name, email } = getUser() ?? {};
console.log(name); // undefined (no throw)`,
      },
    ],
    en: {
      name: "Destructuring Undefined",
      definition: "This TypeError occurs when you try to destructure properties from a value that is null or undefined. Destructuring requires the right-hand side to be an object or array; null and undefined cannot be destructured.",
      causes: [
        "A function or API call returns undefined when an object was expected.",
        "An async data fetch has not resolved yet and the state is still undefined.",
        "A conditional return path leaves the value undefined in some cases.",
        "Destructuring from an optional function parameter that was not provided.",
      ],
      fix: "Provide a fallback with nullish coalescing: const { x } = getValue() ?? {}. Add a default value in the function signature: function fn({ x = 0 } = {}). Always initialize state to an empty object rather than undefined when awaiting async data.",
    },
    es: {
      name: "Desestructuración de undefined",
      definition: "Este TypeError ocurre cuando intentas desestructurar propiedades de un valor que es null o undefined. La desestructuración requiere que el lado derecho sea un objeto o array; null y undefined no pueden desestructurarse.",
      causes: [
        "Una función o llamada a API devuelve undefined cuando se esperaba un objeto.",
        "Una obtención de datos asíncrona aún no se ha resuelto y el estado sigue siendo undefined.",
        "Una ruta de retorno condicional deja el valor undefined en algunos casos.",
        "Desestructuración desde un parámetro de función opcional que no fue proporcionado.",
      ],
      fix: "Proporciona un fallback con nullish coalescing: const { x } = getValue() ?? {}. Agrega un valor predeterminado en la firma de la función: function fn({ x = 0 } = {}). Siempre inicializa el estado a un objeto vacío en lugar de undefined al esperar datos asíncronos.",
    },
  },
  {
    slug: "spread-non-iterable",
    language: "javascript",
    related: ["typeerror", "destructuring-undefined"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const a = [1, 2];
const b = null;
const merged = [...a, ...b];`,
        output: `TypeError: b is not iterable`,
        fixCode: `const a = [1, 2];
const b = null;
const merged = [...a, ...(b ?? [])];
console.log(merged); // [1, 2]`,
      },
    ],
    en: {
      name: "Spread Non-Iterable",
      definition: "This TypeError is thrown when the spread operator (...) is used on a value that does not implement the iterable protocol. Arrays, strings, Sets, and Maps are iterable; plain objects, null, undefined, and numbers are not.",
      causes: [
        "Spreading null or undefined into an array literal.",
        "Spreading a plain object ({}) in an array context (only works in object spread).",
        "Spreading a value from an API that returned null instead of an array.",
        "Attempting to spread a number or boolean value.",
      ],
      fix: "Guard the value before spreading with a fallback: [...(value ?? [])]. Verify that API responses that should be arrays are actually arrays. Use Array.isArray() to validate before spreading. Remember: object spread ({...obj}) and array spread ([...arr]) have different requirements.",
    },
    es: {
      name: "Spread sobre valor no iterable",
      definition: "Este TypeError se lanza cuando el operador spread (...) se usa en un valor que no implementa el protocolo iterable. Los arrays, cadenas, Sets y Maps son iterables; los objetos planos, null, undefined y los números no lo son.",
      causes: [
        "Aplicar spread a null o undefined en un literal de array.",
        "Aplicar spread a un objeto plano ({}) en un contexto de array (solo funciona en spread de objeto).",
        "Aplicar spread a un valor de una API que devolvió null en lugar de un array.",
        "Intentar aplicar spread a un número o valor booleano.",
      ],
      fix: "Protege el valor antes del spread con un fallback: [...(value ?? [])]. Verifica que las respuestas de API que deberían ser arrays lo sean realmente. Usa Array.isArray() para validar antes del spread. Recuerda: el spread de objeto ({...obj}) y el spread de array ([...arr]) tienen requisitos diferentes.",
    },
  },
  {
    slug: "promise-all-rejected",
    language: "javascript",
    related: ["unhandled-promise-rejection", "fetch-network-error"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const results = await Promise.all([
  fetch("/api/users"),
  fetch("/api/missing-endpoint"),  // returns 404, then .json() throws
  fetch("/api/posts"),
]);`,
        output: `Uncaught (in promise) SyntaxError: Unexpected token '<', "<!DOCTYPE..." is not valid JSON`,
        fixCode: `const results = await Promise.allSettled([
  fetch("/api/users").then(r => r.json()),
  fetch("/api/missing-endpoint").then(r => r.json()),
  fetch("/api/posts").then(r => r.json()),
]);
const succeeded = results
  .filter(r => r.status === "fulfilled")
  .map(r => r.value);`,
      },
    ],
    en: {
      name: "Promise.all Rejected",
      definition: "Promise.all() rejects immediately when any one of its input promises rejects, discarding the results of all other promises even if they succeed. This fail-fast behavior is intentional but can be surprising when you need the results of the successful promises.",
      causes: [
        "One of the parallel requests fails while others succeed.",
        "A network error, timeout, or non-OK HTTP status causes one promise to reject.",
        "An exception thrown inside one of the async operations propagates as a rejection.",
      ],
      fix: "Use Promise.allSettled() to get the results of all promises regardless of individual failures. Filter the results by status === 'fulfilled' to extract successful values. Use Promise.all() only when you want all-or-nothing semantics.",
    },
    es: {
      name: "Promise.all rechazado",
      definition: "Promise.all() rechaza inmediatamente cuando cualquiera de sus promesas de entrada es rechazada, descartando los resultados de todas las demás promesas incluso si tienen éxito. Este comportamiento de fallo rápido es intencional pero puede ser sorprendente cuando necesitas los resultados de las promesas exitosas.",
      causes: [
        "Una de las solicitudes paralelas falla mientras otras tienen éxito.",
        "Un error de red, timeout o estado HTTP no OK hace que una promesa sea rechazada.",
        "Una excepción lanzada dentro de una de las operaciones asíncronas se propaga como un rechazo.",
      ],
      fix: "Usa Promise.allSettled() para obtener los resultados de todas las promesas independientemente de los fallos individuales. Filtra los resultados por status === 'fulfilled' para extraer los valores exitosos. Usa Promise.all() solo cuando quieras semántica todo o nada.",
    },
  },
  {
    slug: "illegal-invocation",
    language: "javascript",
    related: ["typeerror", "strict-mode-this"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const log = console.log;
log("hello");`,
        output: `TypeError: Illegal invocation`,
        fixCode: `// Bind the method to its original object
const log = console.log.bind(console);
log("hello"); // works

// Or use an arrow wrapper
const log2 = (...args) => console.log(...args);`,
      },
    ],
    en: {
      name: "Illegal Invocation",
      definition: "This TypeError is thrown when a built-in method is called with the wrong 'this' context. Many native browser and Node.js methods use 'this' internally and will throw if detached from their host object.",
      causes: [
        "Storing a built-in method (like console.log) in a variable and calling it without the original receiver.",
        "Passing a DOM method as a callback where 'this' becomes undefined or window.",
        "Using Function.prototype.call() or .apply() on a native method with the wrong context.",
      ],
      fix: "Use .bind() to preserve the correct 'this': const log = console.log.bind(console). Wrap the method in an arrow function. When passing methods as callbacks, always bind them to their host object first.",
    },
    es: {
      name: "Illegal Invocation",
      definition: "Este TypeError se lanza cuando un método incorporado se llama con el contexto 'this' incorrecto. Muchos métodos nativos del navegador y de Node.js usan 'this' internamente y lanzarán un error si se desvinculan de su objeto host.",
      causes: [
        "Almacenar un método incorporado (como console.log) en una variable y llamarlo sin el receptor original.",
        "Pasar un método DOM como callback donde 'this' se convierte en undefined o window.",
        "Usar Function.prototype.call() o .apply() en un método nativo con el contexto incorrecto.",
      ],
      fix: "Usa .bind() para preservar el 'this' correcto: const log = console.log.bind(console). Envuelve el método en una función flecha. Al pasar métodos como callbacks, vincúlalos siempre a su objeto host primero.",
    },
  },
  {
    slug: "localstorage-quota-exceeded",
    language: "javascript",
    related: ["typeerror", "json-circular-reference"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const bigData = "x".repeat(10 * 1024 * 1024); // 10 MB
localStorage.setItem("cache", bigData);`,
        output: `DOMException: Failed to execute 'setItem' on 'Storage': Setting the value of 'cache' exceeded the quota.`,
        fixCode: `function safeSetItem(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    if (e.name === "QuotaExceededError") {
      localStorage.clear();
      localStorage.setItem(key, value);
    }
  }
}`,
      },
    ],
    en: {
      name: "localStorage Quota Exceeded",
      definition: "A QuotaExceededError (DOMException) is thrown when a write to localStorage or sessionStorage would exceed the browser's storage limit, typically around 5 MB per origin. The error name varies slightly across browsers.",
      causes: [
        "Storing large JSON objects or base64-encoded images in localStorage.",
        "Accumulating many small items over time that together exceed the quota.",
        "Multiple tabs or the same app over time filling up the storage.",
      ],
      fix: "Wrap localStorage.setItem() in a try/catch for QuotaExceededError. Prune old or large items before writing. For larger data, use IndexedDB which has no hard size limit. Consider a cache eviction strategy (LRU, TTL) to keep storage size bounded.",
    },
    es: {
      name: "localStorage cuota excedida",
      definition: "Se lanza un QuotaExceededError (DOMException) cuando una escritura en localStorage o sessionStorage superaría el límite de almacenamiento del navegador, típicamente alrededor de 5 MB por origen. El nombre del error varía ligeramente entre navegadores.",
      causes: [
        "Almacenar objetos JSON grandes o imágenes codificadas en base64 en localStorage.",
        "Acumular muchos elementos pequeños con el tiempo que juntos superan la cuota.",
        "Múltiples pestañas o la misma aplicación con el tiempo llenando el almacenamiento.",
      ],
      fix: "Envuelve localStorage.setItem() en un try/catch para QuotaExceededError. Elimina elementos antiguos o grandes antes de escribir. Para datos más grandes, usa IndexedDB que no tiene límite de tamaño fijo. Considera una estrategia de evicción de caché (LRU, TTL) para mantener el tamaño de almacenamiento acotado.",
    },
  },
  {
    slug: "class-extends-non-constructor",
    language: "javascript",
    related: ["typeerror", "is-not-a-function"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const Base = null;

class Child extends Base {
  greet() { return "hi"; }
}`,
        output: `TypeError: Class extends value null is not a constructor or null`,
        fixCode: `class Base {
  greet() { return "hello"; }
}

class Child extends Base {
  greet() { return super.greet() + " there"; }
}`,
      },
    ],
    en: {
      name: "Class Extends Non-Constructor",
      definition: "This TypeError is thrown when the value after 'extends' is not a constructor function or class. JavaScript allows any expression after 'extends', so a variable holding null, undefined, or a plain object will cause this error at class definition time.",
      causes: [
        "The parent class variable is null because it was not imported correctly.",
        "A circular dependency causes the parent module to export undefined at the time of evaluation.",
        "Extending a value returned by a factory function that returned null on failure.",
        "A typo in the import name resolves to undefined.",
      ],
      fix: "Check that the value you are extending is a class or constructor function. Debug circular imports if the parent is undefined at evaluation time. Add a runtime assertion: if (typeof Base !== 'function') throw new Error('Base is not a constructor').",
    },
    es: {
      name: "Class Extends Non-Constructor",
      definition: "Este TypeError se lanza cuando el valor después de 'extends' no es una función constructora o clase. JavaScript permite cualquier expresión después de 'extends', por lo que una variable que contiene null, undefined o un objeto plano causará este error en el momento de la definición de la clase.",
      causes: [
        "La variable de la clase padre es null porque no se importó correctamente.",
        "Una dependencia circular hace que el módulo padre exporte undefined en el momento de la evaluación.",
        "Extender un valor devuelto por una función factory que devolvió null en caso de fallo.",
        "Un error tipográfico en el nombre de importación resuelve a undefined.",
      ],
      fix: "Verifica que el valor que estás extendiendo sea una clase o función constructora. Depura las importaciones circulares si el padre es undefined en el momento de la evaluación. Agrega una aserción en tiempo de ejecución: if (typeof Base !== 'function') throw new Error('Base is not a constructor').",
    },
  },
  {
    slug: "strict-mode-this",
    language: "javascript",
    related: ["illegal-invocation", "typeerror", "cannot-read-property-of-undefined"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `"use strict";

function greet() {
  console.log(this.name); // 'this' is undefined
}
greet();`,
        output: `TypeError: Cannot read properties of undefined (reading 'name')`,
        fixCode: `"use strict";

const obj = { name: "Alice" };

// Option 1: call with explicit context
greet.call(obj);

// Option 2: use an arrow function inside a method
const person = {
  name: "Alice",
  greet() {
    const inner = () => console.log(this.name); // arrow inherits 'this'
    inner();
  },
};`,
      },
    ],
    en: {
      name: "Strict Mode: 'this' is undefined",
      definition: "In strict mode, a regular function called without an explicit receiver has 'this' set to undefined instead of the global object. This is the correct strict mode behavior, but it breaks code that accidentally relied on 'this' being the global object.",
      causes: [
        "A regular function called as a plain function (not as a method) in strict mode.",
        "A callback passed to setTimeout or an event listener loses its 'this' binding.",
        "ES modules are automatically in strict mode, so all functions in them follow this rule.",
        "A class method extracted and called as a plain function.",
      ],
      fix: "Use arrow functions for callbacks to inherit 'this' from the enclosing scope. Use .bind(this) to explicitly fix the context. Avoid relying on 'this' being the global object; it is bad practice even in sloppy mode.",
    },
    es: {
      name: "Strict mode: 'this' es undefined",
      definition: "En modo estricto, una función regular llamada sin un receptor explícito tiene 'this' establecido a undefined en lugar del objeto global. Este es el comportamiento correcto del modo estricto, pero rompe el código que accidentalmente dependía de que 'this' fuera el objeto global.",
      causes: [
        "Una función regular llamada como función simple (no como método) en modo estricto.",
        "Un callback pasado a setTimeout o un escuchador de eventos pierde su enlace 'this'.",
        "Los módulos ES están automáticamente en modo estricto, por lo que todas las funciones en ellos siguen esta regla.",
        "Un método de clase extraído y llamado como función simple.",
      ],
      fix: "Usa funciones flecha para callbacks para heredar 'this' del ámbito envolvente. Usa .bind(this) para fijar explícitamente el contexto. Evita depender de que 'this' sea el objeto global; es una mala práctica incluso en modo no estricto.",
    },
  },
  {
    slug: "json-circular-reference",
    language: "javascript",
    related: ["typeerror", "localstorage-quota-exceeded"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const a = {};
const b = { ref: a };
a.ref = b; // circular

JSON.stringify(a);`,
        output: `TypeError: Converting circular structure to JSON`,
        fixCode: `function safeStringify(obj) {
  const seen = new WeakSet();
  return JSON.stringify(obj, (key, value) => {
    if (typeof value === "object" && value !== null) {
      if (seen.has(value)) return "[Circular]";
      seen.add(value);
    }
    return value;
  });
}`,
      },
    ],
    en: {
      name: "JSON Circular Reference",
      definition: "JSON.stringify() throws a TypeError when the object graph contains a circular reference, meaning an object refers back to itself (directly or indirectly). JSON is a tree format and cannot represent cycles.",
      causes: [
        "An object has a property that points back to itself or to an ancestor in the graph.",
        "DOM nodes often have circular references (parentNode, ownerDocument).",
        "Express request/response objects contain circular references.",
        "A data model with bidirectional relationships (parent referencing child and child referencing parent).",
      ],
      fix: "Use a replacer function in JSON.stringify() to detect and break cycles. Libraries like flatted or json-stringify-safe handle circular references automatically. Consider using structuredClone() for deep copying instead of JSON round-tripping.",
    },
    es: {
      name: "Referencia circular en JSON",
      definition: "JSON.stringify() lanza un TypeError cuando el grafo de objetos contiene una referencia circular, lo que significa que un objeto hace referencia a sí mismo (directa o indirectamente). JSON es un formato de árbol y no puede representar ciclos.",
      causes: [
        "Un objeto tiene una propiedad que apunta de vuelta a sí mismo o a un ancestro en el grafo.",
        "Los nodos DOM a menudo tienen referencias circulares (parentNode, ownerDocument).",
        "Los objetos request/response de Express contienen referencias circulares.",
        "Un modelo de datos con relaciones bidireccionales (padre referenciando a hijo e hijo referenciando a padre).",
      ],
      fix: "Usa una función replacer en JSON.stringify() para detectar y romper los ciclos. Librerías como flatted o json-stringify-safe manejan las referencias circulares automáticamente. Considera usar structuredClone() para copias profundas en lugar de round-tripping con JSON.",
    },
  },
  {
    slug: "fetch-network-error",
    language: "javascript",
    related: ["cors-error", "unhandled-promise-rejection", "econnreset"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const data = await fetch("https://localhost:9999/api");
const json = await data.json();`,
        output: `TypeError: Failed to fetch`,
        fixCode: `try {
  const res = await fetch("https://api.example.com/data");
  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
  const json = await res.json();
} catch (err) {
  if (err instanceof TypeError) {
    console.error("Network error:", err.message);
  } else {
    console.error("API error:", err.message);
  }
}`,
      },
    ],
    en: {
      name: "Fetch Network Error",
      definition: "fetch() rejects with a TypeError when a network-level failure prevents the request from completing. This is different from an HTTP error status (4xx/5xx): a network error means no response was received at all. Common causes include the server being down, DNS resolution failure, or a CORS preflight rejection.",
      causes: [
        "The server is not running or the URL is unreachable.",
        "A CORS preflight (OPTIONS) request was rejected before the main request.",
        "The browser is offline or the network connection dropped.",
        "An invalid URL scheme or hostname causes DNS resolution to fail.",
      ],
      fix: "Distinguish network errors (TypeError) from HTTP errors (non-ok status). Check the URL and ensure the server is running. Handle both error types explicitly. Use navigator.onLine to provide offline-aware UI feedback.",
    },
    es: {
      name: "Error de red en fetch",
      definition: "fetch() rechaza con un TypeError cuando un fallo a nivel de red impide que la solicitud se complete. Esto es diferente de un estado de error HTTP (4xx/5xx): un error de red significa que no se recibió ninguna respuesta. Las causas comunes incluyen el servidor caído, fallo de resolución DNS o un rechazo de preflight CORS.",
      causes: [
        "El servidor no está en ejecución o la URL es inalcanzable.",
        "Una solicitud preflight CORS (OPTIONS) fue rechazada antes de la solicitud principal.",
        "El navegador está sin conexión o la conexión de red se cayó.",
        "Un esquema de URL o nombre de host inválido hace que la resolución DNS falle.",
      ],
      fix: "Distingue los errores de red (TypeError) de los errores HTTP (estado no ok). Verifica la URL y asegúrate de que el servidor esté en ejecución. Maneja ambos tipos de error explícitamente. Usa navigator.onLine para proporcionar retroalimentación de UI con conciencia de estado offline.",
    },
  },
  {
    slug: "event-listener-memory-leak",
    language: "javascript",
    related: ["max-event-listeners", "useeffect-missing-dependency"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `// Called on every route change
function setup() {
  window.addEventListener("resize", () => {
    console.log("resized");
  });
}`,
        output: `// No immediate error, but memory and CPU usage grow over time.
// Chrome DevTools > Memory > Heap snapshot shows growing listener count.`,
        fixCode: `function handleResize() {
  console.log("resized");
}

function setup() {
  window.addEventListener("resize", handleResize);
}

function teardown() {
  window.removeEventListener("resize", handleResize);
}`,
      },
    ],
    en: {
      name: "Event Listener Memory Leak",
      definition: "Event listener memory leaks occur when listeners are added repeatedly without being removed, causing the count to grow indefinitely. Each listener holds a reference to its closure, preventing garbage collection of the objects it captures. This leads to increased memory usage and potential CPU overhead.",
      causes: [
        "Adding a listener inside a function that is called multiple times without removing the old one.",
        "In React, adding a global listener in useEffect without returning a cleanup function.",
        "Anonymous arrow functions used as listeners cannot be removed with removeEventListener.",
        "Single-page applications that re-run setup code on every navigation without teardown.",
      ],
      fix: "Always store listener references and remove them when they are no longer needed. In React, return a cleanup function from useEffect. Use AbortController to remove multiple listeners at once. Use { once: true } for listeners that should fire only one time.",
    },
    es: {
      name: "Fuga de memoria por escuchadores de eventos",
      definition: "Las fugas de memoria por escuchadores de eventos ocurren cuando se agregan escuchadores repetidamente sin ser eliminados, haciendo que el conteo crezca indefinidamente. Cada escuchador mantiene una referencia a su clausura, impidiendo la recolección de basura de los objetos que captura. Esto conduce a un mayor uso de memoria y posible sobrecarga de CPU.",
      causes: [
        "Agregar un escuchador dentro de una función que se llama múltiples veces sin eliminar el anterior.",
        "En React, agregar un escuchador global en useEffect sin devolver una función de limpieza.",
        "Las funciones flecha anónimas usadas como escuchadores no pueden eliminarse con removeEventListener.",
        "Las aplicaciones de página única que re-ejecutan el código de configuración en cada navegación sin limpieza.",
      ],
      fix: "Siempre almacena las referencias de escuchadores y elimínalas cuando ya no sean necesarias. En React, devuelve una función de limpieza desde useEffect. Usa AbortController para eliminar múltiples escuchadores a la vez. Usa { once: true } para escuchadores que deben dispararse solo una vez.",
    },
  },
  {
    slug: "promise-resolve-called-twice",
    language: "javascript",
    related: ["unhandled-promise-rejection", "promise-all-rejected"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const p = new Promise((resolve, reject) => {
  resolve("first");
  resolve("second"); // silently ignored
  reject(new Error("oops")); // also silently ignored
});
const val = await p;
console.log(val); // "first"`,
        output: `first
// No error is thrown. The second resolve and the reject are silently ignored.`,
        fixCode: `// Promise state is immutable once settled.
// If you need multiple values, use an event emitter or async generator.
async function* stream() {
  yield "first";
  yield "second";
}
for await (const val of stream()) {
  console.log(val);
}`,
      },
    ],
    en: {
      name: "Promise Resolve Called Twice",
      definition: "Calling resolve() or reject() more than once inside a Promise constructor is silently ignored. A Promise can only be settled once. This is not an error per se, but a common source of subtle bugs where developers expect multiple values or callbacks from a single promise.",
      causes: [
        "A callback-based API calls its callback more than once, and each call triggers resolve.",
        "Both a success path and an error path call resolve instead of one calling reject.",
        "An event listener inside a Promise constructor fires multiple times.",
      ],
      fix: "Promises model a single future value. For multiple values, use an EventEmitter, RxJS Observable, or an async generator. Ensure that each code path inside the Promise executor calls either resolve or reject exactly once, then returns.",
    },
    es: {
      name: "Promise resolve llamado dos veces",
      definition: "Llamar a resolve() o reject() más de una vez dentro del constructor de una Promise se ignora silenciosamente. Una Promise solo puede resolverse una vez. Esto no es un error en sí, pero es una fuente común de bugs sutiles donde los desarrolladores esperan múltiples valores o callbacks de una sola promesa.",
      causes: [
        "Una API basada en callbacks llama a su callback más de una vez, y cada llamada activa resolve.",
        "Tanto una ruta de éxito como una de error llaman a resolve en lugar de que una llame a reject.",
        "Un escuchador de eventos dentro del constructor de una Promise se dispara múltiples veces.",
      ],
      fix: "Las Promises modelan un único valor futuro. Para múltiples valores, usa un EventEmitter, RxJS Observable o un generador asíncrono. Asegúrate de que cada ruta de código dentro del ejecutor de Promise llame exactamente una vez a resolve o reject, y luego retorne.",
    },
  },
  {
    slug: "generator-already-closed",
    language: "javascript",
    related: ["runtimeerror", "stopiteration"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function* counter() {
  yield 1;
  yield 2;
}

const gen = counter();
console.log(gen.next()); // { value: 1, done: false }
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: undefined, done: true }
console.log(gen.next()); // { value: undefined, done: true } -- silently no-ops`,
        output: `{ value: 1, done: false }
{ value: 2, done: false }
{ value: undefined, done: true }
{ value: undefined, done: true }`,
        fixCode: `function* counter() {
  yield 1;
  yield 2;
}

const gen = counter();
let result = gen.next();
while (!result.done) {
  console.log(result.value);
  result = gen.next();
}`,
      },
    ],
    en: {
      name: "Generator Already Closed",
      definition: "Once a generator function returns (or its body is exhausted), calling .next() on it returns { value: undefined, done: true } silently rather than throwing an error. This can cause subtle bugs where a loop or consumer silently stops receiving values without any indication of why.",
      causes: [
        "Calling .next() after the generator has already returned or thrown.",
        "An early return statement exits the generator before all values are yielded.",
        "Calling gen.return() explicitly closes the generator.",
        "An exception thrown inside the generator closes it.",
      ],
      fix: "Always check the done property from .next() results. Use for...of loops which handle the done signal automatically. If you need a restartable source of values, recreate the generator rather than reusing a closed one.",
    },
    es: {
      name: "Generador ya cerrado",
      definition: "Una vez que una función generadora retorna (o su cuerpo se agota), llamar a .next() sobre ella devuelve { value: undefined, done: true } silenciosamente en lugar de lanzar un error. Esto puede causar bugs sutiles donde un bucle o consumidor deja silenciosamente de recibir valores sin ninguna indicación del porqué.",
      causes: [
        "Llamar a .next() después de que el generador ya haya retornado o lanzado.",
        "Una sentencia return anticipada sale del generador antes de que se hayan producido todos los valores.",
        "Llamar a gen.return() cierra explícitamente el generador.",
        "Una excepción lanzada dentro del generador lo cierra.",
      ],
      fix: "Siempre verifica la propiedad done de los resultados de .next(). Usa bucles for...of que manejan la señal done automáticamente. Si necesitas una fuente reiniciable de valores, recrea el generador en lugar de reutilizar uno cerrado.",
    },
  },
  {
    slug: "ts-implicit-any",
    language: "javascript",
    related: ["ts-cannot-find-name", "property-does-not-exist-on-type"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `// tsconfig: "strict": true
function greet(name) {
  return "Hello, " + name;
}`,
        output: `error TS7006: Parameter 'name' implicitly has an 'any' type.`,
        fixCode: `function greet(name: string): string {
  return "Hello, " + name;
}`,
      },
    ],
    en: {
      name: "TS7006: Implicit Any",
      definition: "TypeScript error TS7006 is reported when a function parameter has no type annotation and TypeScript cannot infer its type, so it would default to 'any'. With noImplicitAny enabled (included in strict mode), TypeScript rejects this because 'any' disables type checking.",
      causes: [
        "A function parameter is declared without a type annotation.",
        "A variable is declared with let or const without an annotation and no initializer.",
        "A callback parameter is not typed and TypeScript cannot infer it from context.",
      ],
      fix: "Add explicit type annotations to all function parameters. Enable TypeScript's strict mode to catch these issues early. If the type is genuinely unknown, prefer 'unknown' over 'any' and narrow it with type guards before use.",
    },
    es: {
      name: "TS7006: Any implícito",
      definition: "El error TS7006 de TypeScript se reporta cuando un parámetro de función no tiene anotación de tipo y TypeScript no puede inferir su tipo, por lo que usaría 'any' por defecto. Con noImplicitAny habilitado (incluido en modo strict), TypeScript rechaza esto porque 'any' deshabilita la verificación de tipos.",
      causes: [
        "Un parámetro de función se declara sin anotación de tipo.",
        "Una variable se declara con let o const sin una anotación y sin inicializador.",
        "Un parámetro de callback no está tipado y TypeScript no puede inferirlo del contexto.",
      ],
      fix: "Agrega anotaciones de tipo explícitas a todos los parámetros de función. Habilita el modo strict de TypeScript para detectar estos problemas temprano. Si el tipo es genuinamente desconocido, prefiere 'unknown' sobre 'any' y estrecha el tipo con guardas de tipo antes de usarlo.",
    },
  },
  {
    slug: "ts-cannot-find-name",
    language: "javascript",
    related: ["ts-implicit-any", "ts-cannot-find-module", "nameerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const result = add(2, 3); // 'add' not imported`,
        output: `error TS2304: Cannot find name 'add'.`,
        fixCode: `import { add } from "./math";

const result = add(2, 3);`,
      },
    ],
    en: {
      name: "TS2304: Cannot Find Name",
      definition: "TypeScript error TS2304 is reported when an identifier is used but TypeScript cannot find a declaration for it in the current scope. This is the TypeScript equivalent of a ReferenceError and is caught at compile time.",
      causes: [
        "A function, variable, or type is used without being imported or declared.",
        "A global type (like window, document, or process) is used without the appropriate @types package.",
        "A type from a third-party library is used without installing @types for that library.",
        "A typo in the identifier name.",
      ],
      fix: "Import the identifier from the correct module. Install the relevant @types package for missing globals. Check for typos in names. Configure your tsconfig.json lib or types array to include the environment globals you need.",
    },
    es: {
      name: "TS2304: Cannot Find Name",
      definition: "El error TS2304 de TypeScript se reporta cuando se usa un identificador pero TypeScript no puede encontrar una declaración para él en el ámbito actual. Este es el equivalente TypeScript de un ReferenceError y se detecta en tiempo de compilación.",
      causes: [
        "Se usa una función, variable o tipo sin ser importado o declarado.",
        "Se usa un tipo global (como window, document o process) sin el paquete @types apropiado.",
        "Se usa un tipo de una librería de terceros sin instalar @types para esa librería.",
        "Un error tipográfico en el nombre del identificador.",
      ],
      fix: "Importa el identificador desde el módulo correcto. Instala el paquete @types relevante para los globales faltantes. Verifica errores tipográficos en los nombres. Configura el array lib o types de tu tsconfig.json para incluir los globales de entorno que necesitas.",
    },
  },
  {
    slug: "ts-cannot-find-module",
    language: "javascript",
    related: ["ts-cannot-find-name", "modulenotfounderror", "err-module-not-found"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `import { format } from "date-fns";`,
        output: `error TS2307: Cannot find module 'date-fns' or its corresponding type declarations.`,
        fixCode: `// First install the package
// npm install date-fns
import { format } from "date-fns";`,
      },
    ],
    en: {
      name: "TS2307: Cannot Find Module",
      definition: "TypeScript error TS2307 is reported when a module import cannot be resolved. This happens when the package is not installed, the path is wrong, or the package lacks TypeScript type declarations.",
      causes: [
        "The npm package is referenced but not installed (missing from node_modules).",
        "The package exists but has no type declarations and no @types counterpart.",
        "A relative path import has a typo or points to a file that does not exist.",
        "The moduleResolution setting in tsconfig.json is incompatible with the package's exports field.",
      ],
      fix: "Run npm install for the missing package. Install @types/package-name if the package lacks built-in types. For relative imports, verify the file path and extension. Check moduleResolution: 'bundler' or 'node16' in tsconfig.json for modern packages.",
    },
    es: {
      name: "TS2307: Cannot Find Module",
      definition: "El error TS2307 de TypeScript se reporta cuando no se puede resolver una importación de módulo. Esto ocurre cuando el paquete no está instalado, la ruta es incorrecta o el paquete carece de declaraciones de tipos TypeScript.",
      causes: [
        "El paquete npm se referencia pero no está instalado (falta en node_modules).",
        "El paquete existe pero no tiene declaraciones de tipos y no tiene un @types correspondiente.",
        "Una importación de ruta relativa tiene un error tipográfico o apunta a un archivo que no existe.",
        "La configuración moduleResolution en tsconfig.json es incompatible con el campo exports del paquete.",
      ],
      fix: "Ejecuta npm install para el paquete faltante. Instala @types/nombre-paquete si el paquete carece de tipos integrados. Para importaciones relativas, verifica la ruta del archivo y la extensión. Comprueba moduleResolution: 'bundler' o 'node16' en tsconfig.json para paquetes modernos.",
    },
  },
  {
    slug: "ts-not-all-code-paths-return",
    language: "javascript",
    related: ["ts-implicit-any", "ts-possibly-undefined"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function getLabel(code: number): string {
  if (code === 200) return "OK";
  if (code === 404) return "Not Found";
  // missing: no return for other codes
}`,
        output: `error TS2366: Function lacks ending return statement and return type does not include 'undefined'.`,
        fixCode: `function getLabel(code: number): string {
  if (code === 200) return "OK";
  if (code === 404) return "Not Found";
  return "Unknown";
}`,
      },
    ],
    en: {
      name: "TS2366: Not All Code Paths Return",
      definition: "TypeScript error TS2366 is reported when a function is declared to return a specific type but has at least one code path that reaches the end of the function without a return statement. The function would implicitly return undefined on that path.",
      causes: [
        "A conditional chain does not cover all possible inputs with a return statement.",
        "A switch statement is missing a default case that returns a value.",
        "An if/else chain handles some cases but not all.",
        "Early returns in try/catch blocks leave the end of the function reachable.",
      ],
      fix: "Add a final return statement that covers all unhandled cases. Consider throwing an error for truly unreachable paths to make the intent explicit. Use a switch with an exhaustive check or a lookup table to eliminate branching.",
    },
    es: {
      name: "TS2366: No todas las rutas de código retornan",
      definition: "El error TS2366 de TypeScript se reporta cuando una función está declarada para devolver un tipo específico pero tiene al menos una ruta de código que llega al final de la función sin una sentencia return. La función devolvería undefined implícitamente en esa ruta.",
      causes: [
        "Una cadena condicional no cubre todas las entradas posibles con una sentencia return.",
        "Una sentencia switch carece de un caso default que devuelva un valor.",
        "Una cadena if/else maneja algunos casos pero no todos.",
        "Los returns anticipados en bloques try/catch dejan el final de la función alcanzable.",
      ],
      fix: "Agrega una sentencia return final que cubra todos los casos no manejados. Considera lanzar un error para rutas verdaderamente inalcanzables para hacer la intención explícita. Usa un switch con una verificación exhaustiva o una tabla de búsqueda para eliminar las ramificaciones.",
    },
  },
  {
    slug: "ts-no-overload-matches",
    language: "javascript",
    related: ["ts-implicit-any", "typeerror", "ts-generic-constraint"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function process(input: string): string;
function process(input: number): number;
function process(input: string | number): string | number {
  return input;
}

process(true); // boolean not in overloads`,
        output: `error TS2769: No overload matches this call.`,
        fixCode: `function process(input: string): string;
function process(input: number): number;
function process(input: string | number): string | number {
  return input;
}

process("hello"); // OK
process(42);      // OK`,
      },
    ],
    en: {
      name: "TS2769: No Overload Matches",
      definition: "TypeScript error TS2769 is reported when a function call does not match any of the declared overload signatures. TypeScript checks each overload in order and reports this error if none of them accepts the provided argument types.",
      causes: [
        "Calling a function with an argument type not covered by any overload.",
        "Passing a union type where each overload only accepts one branch of the union.",
        "A type mismatch in a third-party library function call.",
        "Incorrect generic type arguments that fail all overload checks.",
      ],
      fix: "Check all overload signatures and ensure your argument matches one of them. Add a new overload if you need to support an additional type. If using a library, check the type definitions for what the function actually accepts.",
    },
    es: {
      name: "TS2769: No hay sobrecarga que coincida",
      definition: "El error TS2769 de TypeScript se reporta cuando una llamada a función no coincide con ninguna de las firmas de sobrecarga declaradas. TypeScript verifica cada sobrecarga en orden y reporta este error si ninguna acepta los tipos de argumentos proporcionados.",
      causes: [
        "Llamar a una función con un tipo de argumento no cubierto por ninguna sobrecarga.",
        "Pasar un tipo unión donde cada sobrecarga solo acepta una rama de la unión.",
        "Un desajuste de tipo en una llamada a función de librería de terceros.",
        "Argumentos de tipo genérico incorrectos que fallan todas las verificaciones de sobrecarga.",
      ],
      fix: "Verifica todas las firmas de sobrecarga y asegúrate de que tu argumento coincida con una de ellas. Agrega una nueva sobrecarga si necesitas soportar un tipo adicional. Si usas una librería, verifica las definiciones de tipo para saber qué acepta realmente la función.",
    },
  },
  {
    slug: "ts-readonly-violation",
    language: "javascript",
    related: ["assignment-to-constant-variable", "ts-implicit-any", "property-does-not-exist-on-type"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `interface Config {
  readonly apiUrl: string;
}

const config: Config = { apiUrl: "https://api.example.com" };
config.apiUrl = "https://other.com";`,
        output: `error TS2540: Cannot assign to 'apiUrl' because it is a read-only property.`,
        fixCode: `interface Config {
  readonly apiUrl: string;
}

const config: Config = { apiUrl: "https://api.example.com" };
// Create a new object instead of mutating
const updatedConfig: Config = { ...config, apiUrl: "https://other.com" };`,
      },
    ],
    en: {
      name: "TS2540: Readonly Violation",
      definition: "TypeScript error TS2540 is reported when code attempts to assign to a property marked as readonly. The readonly modifier makes a property immutable after initialization, providing compile-time protection against accidental mutation.",
      causes: [
        "Directly assigning to a property declared with readonly.",
        "Mutating a property of a Readonly<T> or ReadonlyArray<T> type.",
        "Trying to modify a tuple element beyond its declared length.",
        "Attempting to write to a class property decorated with readonly outside the constructor.",
      ],
      fix: "Treat readonly values as immutable and create new objects with the updated values using spread or structuredClone. If mutation is necessary, remove readonly from the interface. Use as unknown as MutableType only as a last resort and document why.",
    },
    es: {
      name: "TS2540: Violación de readonly",
      definition: "El error TS2540 de TypeScript se reporta cuando el código intenta asignar a una propiedad marcada como readonly. El modificador readonly hace que una propiedad sea inmutable después de la inicialización, proporcionando protección en tiempo de compilación contra mutaciones accidentales.",
      causes: [
        "Asignar directamente a una propiedad declarada con readonly.",
        "Mutar una propiedad de un tipo Readonly<T> o ReadonlyArray<T>.",
        "Intentar modificar un elemento de tupla más allá de su longitud declarada.",
        "Intentar escribir en una propiedad de clase decorada con readonly fuera del constructor.",
      ],
      fix: "Trata los valores readonly como inmutables y crea nuevos objetos con los valores actualizados usando spread o structuredClone. Si la mutación es necesaria, elimina readonly de la interfaz. Usa as unknown as MutableType solo como último recurso y documenta el motivo.",
    },
  },
  {
    slug: "ts-index-signature",
    language: "javascript",
    related: ["ts-implicit-any", "ts-cannot-find-name", "property-does-not-exist-on-type"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `interface Config {
  host: string;
  port: number;
}

const config: Config = { host: "localhost", port: 3000 };
const key = "host";
const value = config[key]; // dynamic access`,
        output: `error TS7053: Element implicitly has an 'any' type because expression of type 'string' can't be used to index type 'Config'.`,
        fixCode: `interface Config {
  host: string;
  port: number;
}

const config: Config = { host: "localhost", port: 3000 };
const key: keyof Config = "host";
const value = config[key]; // typed correctly`,
      },
    ],
    en: {
      name: "TS7053: No Index Signature",
      definition: "TypeScript error TS7053 occurs when you use a dynamic string key to access an object that has no index signature. TypeScript cannot guarantee that an arbitrary string key exists on the object, so it requires either a typed key (keyof T) or an explicit index signature.",
      causes: [
        "Accessing an object property with a string variable instead of a literal key.",
        "Using a computed property key without constraining its type to keyof T.",
        "Iterating over Object.keys() results, which are typed as string[].",
      ],
      fix: "Constrain the key type to keyof Config. Use Record<string, unknown> for objects that truly have arbitrary string keys. Cast with (obj as Record<string, unknown>)[key] when you need a quick escape hatch but add a runtime check.",
    },
    es: {
      name: "TS7053: Sin firma de índice",
      definition: "El error TS7053 de TypeScript ocurre cuando se usa una clave de cadena dinámica para acceder a un objeto que no tiene firma de índice. TypeScript no puede garantizar que una clave de cadena arbitraria exista en el objeto, por lo que requiere una clave tipada (keyof T) o una firma de índice explícita.",
      causes: [
        "Acceder a una propiedad de objeto con una variable de cadena en lugar de una clave literal.",
        "Usar una clave de propiedad calculada sin restringir su tipo a keyof T.",
        "Iterar sobre los resultados de Object.keys(), que se tipan como string[].",
      ],
      fix: "Restringe el tipo de clave a keyof Config. Usa Record<string, unknown> para objetos que verdaderamente tienen claves de cadena arbitrarias. Haz un cast con (obj as Record<string, unknown>)[key] cuando necesites una salida rápida pero agrega una verificación en tiempo de ejecución.",
    },
  },
  {
    slug: "ts-generic-constraint",
    language: "javascript",
    related: ["ts-implicit-any", "ts-no-overload-matches", "typeerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function getLength<T>(value: T): number {
  return value.length; // T has no 'length' constraint
}`,
        output: `error TS2339: Property 'length' does not exist on type 'T'.`,
        fixCode: `function getLength<T extends { length: number }>(value: T): number {
  return value.length; // works for arrays, strings, etc.
}`,
      },
    ],
    en: {
      name: "TS2344: Generic Constraint Violation",
      definition: "TypeScript reports this error when a type argument does not satisfy the constraints declared for a generic type parameter. Constraints are declared with 'extends' and limit which types can be used as type arguments.",
      causes: [
        "Accessing a property on a generic type T without constraining T to have that property.",
        "Passing a type argument that doesn't implement the required interface.",
        "Using conditional types or mapped types that require specific constraints.",
      ],
      fix: "Add an extends constraint to the generic parameter: <T extends SomeInterface>. Narrow the constraint to the minimum shape required. If the function should accept any type, avoid accessing specific properties and use type guards instead.",
    },
    es: {
      name: "TS2344: Violación de restricción genérica",
      definition: "TypeScript reporta este error cuando un argumento de tipo no satisface las restricciones declaradas para un parámetro de tipo genérico. Las restricciones se declaran con 'extends' y limitan qué tipos pueden usarse como argumentos de tipo.",
      causes: [
        "Acceder a una propiedad en un tipo genérico T sin restringir T para que tenga esa propiedad.",
        "Pasar un argumento de tipo que no implementa la interfaz requerida.",
        "Usar tipos condicionales o mapeados que requieren restricciones específicas.",
      ],
      fix: "Agrega una restricción extends al parámetro genérico: <T extends SomeInterface>. Estrecha la restricción a la forma mínima requerida. Si la función debe aceptar cualquier tipo, evita acceder a propiedades específicas y usa guardas de tipo en su lugar.",
    },
  },
  {
    slug: "ts-possibly-undefined",
    language: "javascript",
    related: ["object-is-possibly-null", "ts-implicit-any", "ts-readonly-violation"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `interface User {
  name: string;
  address?: {
    city: string;
  };
}

function getCity(user: User): string {
  return user.address.city; // address may be undefined
}`,
        output: `error TS18048: 'user.address' is possibly 'undefined'.`,
        fixCode: `function getCity(user: User): string | undefined {
  return user.address?.city;
}`,
      },
    ],
    en: {
      name: "TS18048: Possibly Undefined",
      definition: "TypeScript error TS18048 is reported when a value that might be undefined is accessed without a null check. This is similar to the 'object is possibly null' error but specifically for optional properties and values typed as T | undefined.",
      causes: [
        "Accessing a property on an optional field without a guard.",
        "Using the result of Array.find() which can return undefined.",
        "A function return type includes undefined but the caller doesn't check.",
        "Map.get() returns T | undefined and the value is used directly.",
      ],
      fix: "Use optional chaining (?.) for safe property access. Add an explicit if check before using the value. Return T | undefined from your function and let callers handle the undefined case. Use nullish coalescing (??) to provide a default value.",
    },
    es: {
      name: "TS18048: Posiblemente undefined",
      definition: "El error TS18048 de TypeScript se reporta cuando se accede a un valor que podría ser undefined sin una verificación de null. Es similar al error 'object is possibly null' pero específicamente para propiedades opcionales y valores tipados como T | undefined.",
      causes: [
        "Acceder a una propiedad en un campo opcional sin una guardia.",
        "Usar el resultado de Array.find() que puede devolver undefined.",
        "El tipo de retorno de una función incluye undefined pero quien la llama no lo verifica.",
        "Map.get() devuelve T | undefined y el valor se usa directamente.",
      ],
      fix: "Usa optional chaining (?.) para acceso seguro a propiedades. Agrega una verificación if explícita antes de usar el valor. Devuelve T | undefined desde tu función y deja que quien la llame maneje el caso undefined. Usa nullish coalescing (??) para proporcionar un valor predeterminado.",
    },
  },
  {
    slug: "ts-abstract-not-implemented",
    language: "javascript",
    related: ["ts-implicit-any", "notimplementederror", "ts-generic-constraint"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `abstract class Shape {
  abstract area(): number;
}

class Circle extends Shape {
  // forgot to implement area()
}`,
        output: `error TS2515: Non-abstract class 'Circle' does not implement inherited abstract member 'area' from class 'Shape'.`,
        fixCode: `abstract class Shape {
  abstract area(): number;
}

class Circle extends Shape {
  constructor(private radius: number) {
    super();
  }
  area(): number {
    return Math.PI * this.radius ** 2;
  }
}`,
      },
    ],
    en: {
      name: "TS2515: Abstract Member Not Implemented",
      definition: "TypeScript error TS2515 is reported when a concrete (non-abstract) class extends an abstract class but does not implement all of its abstract members. Abstract members define the interface that subclasses must fulfill.",
      causes: [
        "A subclass is missing an implementation of one or more abstract methods.",
        "A method was added to the abstract class but not yet added to all subclasses.",
        "Copy-pasting a class definition without updating the abstract implementations.",
        "Renaming an abstract method without updating the subclass override.",
      ],
      fix: "Implement all abstract methods in your concrete class. Your IDE will usually show which methods are missing. When adding a new abstract method to a base class, TypeScript will immediately flag all subclasses that need updating.",
    },
    es: {
      name: "TS2515: Miembro abstracto no implementado",
      definition: "El error TS2515 de TypeScript se reporta cuando una clase concreta (no abstracta) extiende una clase abstracta pero no implementa todos sus miembros abstractos. Los miembros abstractos definen la interfaz que las subclases deben cumplir.",
      causes: [
        "A una subclase le falta una implementación de uno o más métodos abstractos.",
        "Se agregó un método a la clase abstracta pero aún no se agregó a todas las subclases.",
        "Copiar y pegar una definición de clase sin actualizar las implementaciones abstractas.",
        "Renombrar un método abstracto sin actualizar la sobreescritura de la subclase.",
      ],
      fix: "Implementa todos los métodos abstractos en tu clase concreta. Tu IDE generalmente mostrará qué métodos faltan. Al agregar un nuevo método abstracto a una clase base, TypeScript marcará inmediatamente todas las subclases que necesitan actualizarse.",
    },
  },
  {
    slug: "invalid-hook-call",
    language: "javascript",
    related: ["rendered-fewer-hooks", "too-many-re-renders", "each-child-needs-a-key"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function getUser() {
  // regular function, not a component
  const [name, setName] = useState("Alice");
  return name;
}`,
        output: `Error: Invalid hook call. Hooks can only be called inside of the body of a function component.`,
        fixCode: `function UserName() {
  // uppercase name: React treats this as a component
  const [name, setName] = useState("Alice");
  return <span>{name}</span>;
}`,
      },
    ],
    en: {
      name: "Invalid Hook Call",
      definition: "React throws this error when a hook (useState, useEffect, etc.) is called outside the body of a function component or custom hook. Hooks rely on a consistent call order that React tracks per component instance, so they cannot be used in regular functions, class components, or conditionally.",
      causes: [
        "Calling a hook inside a regular (non-React) function.",
        "Calling a hook inside a class component.",
        "Calling a hook conditionally (inside an if or try/catch).",
        "Having two conflicting versions of React in node_modules.",
      ],
      fix: "Only call hooks at the top level of function components or custom hooks. Move hook calls out of conditions, loops, and nested functions. If you need conditional logic, put it inside the hook, not around the hook call. Check for duplicate React packages with npm ls react.",
    },
    es: {
      name: "Invalid Hook Call",
      definition: "React lanza este error cuando un hook (useState, useEffect, etc.) se llama fuera del cuerpo de un componente de función o hook personalizado. Los hooks dependen de un orden de llamada consistente que React rastrea por instancia de componente, por lo que no pueden usarse en funciones regulares, componentes de clase o condicionalmente.",
      causes: [
        "Llamar a un hook dentro de una función regular (no React).",
        "Llamar a un hook dentro de un componente de clase.",
        "Llamar a un hook condicionalmente (dentro de un if o try/catch).",
        "Tener dos versiones conflictivas de React en node_modules.",
      ],
      fix: "Solo llama a los hooks en el nivel superior de los componentes de función o hooks personalizados. Mueve las llamadas a hooks fuera de condiciones, bucles y funciones anidadas. Si necesitas lógica condicional, ponla dentro del hook, no alrededor de la llamada al hook. Verifica paquetes React duplicados con npm ls react.",
    },
  },
  {
    slug: "objects-not-valid-as-react-child",
    language: "javascript",
    related: ["invalid-hook-call", "nothing-was-returned-from-render"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function Profile({ user }) {
  return <div>{user}</div>; // user is an object, not a string
}`,
        output: `Error: Objects are not valid as a React child (found: object with keys {name, email}).
If you meant to render a collection of children, use an array instead.`,
        fixCode: `function Profile({ user }) {
  return (
    <div>
      <span>{user.name}</span>
      <span>{user.email}</span>
    </div>
  );
}`,
      },
    ],
    en: {
      name: "Objects Not Valid as React Child",
      definition: "React can only render strings, numbers, booleans, null, undefined, and React elements as children. Passing a plain JavaScript object directly as JSX content throws this error because React does not know how to serialize an arbitrary object to the DOM.",
      causes: [
        "Rendering a whole object instead of one of its string properties.",
        "Accidentally passing a Date object instead of calling .toLocaleDateString().",
        "Rendering the result of an API call before it is transformed into renderable data.",
        "A Promise or array of objects placed directly in JSX.",
      ],
      fix: "Access the specific string or number property you want to display. Use JSON.stringify(obj) for debugging only (not for production UI). Transform API responses into renderable primitives before rendering them.",
    },
    es: {
      name: "Objects Not Valid as React Child",
      definition: "React solo puede renderizar cadenas, números, booleanos, null, undefined y elementos React como hijos. Pasar un objeto JavaScript plano directamente como contenido JSX lanza este error porque React no sabe cómo serializar un objeto arbitrario al DOM.",
      causes: [
        "Renderizar un objeto completo en lugar de una de sus propiedades de cadena.",
        "Pasar accidentalmente un objeto Date en lugar de llamar a .toLocaleDateString().",
        "Renderizar el resultado de una llamada API antes de que se transforme en datos renderizables.",
        "Una Promise o array de objetos colocados directamente en JSX.",
      ],
      fix: "Accede a la propiedad de cadena o número específica que quieres mostrar. Usa JSON.stringify(obj) solo para depuración (no para UI de producción). Transforma las respuestas de la API en primitivos renderizables antes de renderizarlos.",
    },
  },
  {
    slug: "nothing-was-returned-from-render",
    language: "javascript",
    related: ["objects-not-valid-as-react-child", "invalid-hook-call"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function Button({ label }) {
  // forgot return keyword
  <button>{label}</button>;
}`,
        output: `Error: Nothing was returned from render. This usually means a return statement is missing.`,
        fixCode: `function Button({ label }) {
  return <button>{label}</button>;
}`,
      },
    ],
    en: {
      name: "Nothing Was Returned from Render",
      definition: "React requires every function component to return a React element, null, or undefined. This error is thrown when a component's render function returns nothing (undefined) because the JSX expression was written without a return statement.",
      causes: [
        "The return keyword is missing before JSX in a function component.",
        "An arrow function uses {} body syntax instead of () which requires an explicit return.",
        "A conditional render accidentally returns undefined on some code path.",
        "A component function has a missing return in a branch.",
      ],
      fix: "Add the return keyword before your JSX. For arrow function components, either use the parenthesis form (=> (...)) or add an explicit return inside the braces. Return null instead of undefined if the component should render nothing conditionally.",
    },
    es: {
      name: "Nothing Was Returned from Render",
      definition: "React requiere que cada componente de función devuelva un elemento React, null o undefined. Este error se lanza cuando la función de renderizado de un componente no devuelve nada (undefined) porque la expresión JSX se escribió sin una sentencia return.",
      causes: [
        "Falta la palabra clave return antes del JSX en un componente de función.",
        "Una función flecha usa la sintaxis de cuerpo {} en lugar de () que requiere un return explícito.",
        "Un renderizado condicional devuelve accidentalmente undefined en alguna ruta de código.",
        "Una función de componente tiene un return faltante en una rama.",
      ],
      fix: "Agrega la palabra clave return antes de tu JSX. Para componentes de función flecha, usa la forma de paréntesis (=> (...)) o agrega un return explícito dentro de las llaves. Devuelve null en lugar de undefined si el componente no debe renderizar nada condicionalmente.",
    },
  },
  {
    slug: "hydration-failed",
    language: "javascript",
    related: ["invalid-hook-call", "too-many-re-renders", "useeffect-missing-dependency"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function Timestamp() {
  // Different on server vs client
  return <p>{new Date().toLocaleTimeString()}</p>;
}`,
        output: `Error: Hydration failed because the initial UI does not match what was rendered on the server.`,
        fixCode: `"use client";
import { useEffect, useState } from "react";

function Timestamp() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    setTime(new Date().toLocaleTimeString());
  }, []);
  return <p>{time ?? "Loading..."}</p>;
}`,
      },
    ],
    en: {
      name: "Hydration Failed",
      definition: "React 18's hydration error occurs when the HTML sent from the server does not match the component tree that React tries to render on the client. React expects the initial client render to be identical to the server render so it can 'adopt' the existing DOM nodes.",
      causes: [
        "Rendering dynamic values like new Date() or Math.random() that differ between server and client.",
        "Reading browser-only APIs like window or localStorage during the initial render.",
        "Rendering content based on cookies or auth state that differs between environments.",
        "Using a third-party component that is not SSR-safe.",
      ],
      fix: "Defer dynamic content to a useEffect that runs only on the client. Use suppressHydrationWarning sparingly for truly intentional differences (like timestamps). Keep the initial render deterministic and identical on both server and client.",
    },
    es: {
      name: "Hydration Failed",
      definition: "El error de hidratación de React 18 ocurre cuando el HTML enviado desde el servidor no coincide con el árbol de componentes que React intenta renderizar en el cliente. React espera que el renderizado inicial del cliente sea idéntico al renderizado del servidor para poder 'adoptar' los nodos DOM existentes.",
      causes: [
        "Renderizar valores dinámicos como new Date() o Math.random() que difieren entre servidor y cliente.",
        "Leer APIs solo del navegador como window o localStorage durante el renderizado inicial.",
        "Renderizar contenido basado en cookies o estado de autenticación que difiere entre entornos.",
        "Usar un componente de terceros que no es seguro para SSR.",
      ],
      fix: "Difiere el contenido dinámico a un useEffect que se ejecuta solo en el cliente. Usa suppressHydrationWarning con moderación para diferencias verdaderamente intencionales (como marcas de tiempo). Mantén el renderizado inicial determinista e idéntico tanto en servidor como en cliente.",
    },
  },
  {
    slug: "cannot-update-during-rendering",
    language: "javascript",
    related: ["too-many-re-renders", "invalid-hook-call", "rendered-fewer-hooks"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function Parent() {
  const [count, setCount] = useState(0);
  return <Child onMount={() => setCount(1)} />;
}

function Child({ onMount }) {
  onMount(); // called during render, triggers parent state update
  return <div>Child</div>;
}`,
        output: `Warning: Cannot update a component (Parent) while rendering a different component (Child).`,
        fixCode: `function Child({ onMount }) {
  useEffect(() => {
    onMount(); // runs after render, safe
  }, [onMount]);
  return <div>Child</div>;
}`,
      },
    ],
    en: {
      name: "Cannot Update During Rendering",
      definition: "React warns when a component's setState is triggered while another component is in the middle of its render phase. React processes one component at a time during rendering, and calling setState from another component's render creates a cascade that React cannot handle synchronously.",
      causes: [
        "Calling a parent's state updater function directly inside a child's render body.",
        "Triggering side effects (including state updates) during render instead of in useEffect.",
        "A callback prop being called synchronously inside JSX.",
      ],
      fix: "Move any state updates that should happen as a side effect of rendering into a useEffect hook. Only call setState in event handlers or useEffect, never in the render body of a component.",
    },
    es: {
      name: "Cannot Update During Rendering",
      definition: "React advierte cuando el setState de un componente se activa mientras otro componente está en medio de su fase de renderizado. React procesa un componente a la vez durante el renderizado, y llamar a setState desde el renderizado de otro componente crea una cascada que React no puede manejar sincrónicamente.",
      causes: [
        "Llamar a la función actualizadora de estado de un padre directamente dentro del cuerpo de renderizado de un hijo.",
        "Activar efectos secundarios (incluidas actualizaciones de estado) durante el renderizado en lugar de en useEffect.",
        "Un prop de callback siendo llamado sincrónicamente dentro de JSX.",
      ],
      fix: "Mueve cualquier actualización de estado que deba ocurrir como efecto secundario del renderizado a un hook useEffect. Solo llama a setState en manejadores de eventos o useEffect, nunca en el cuerpo de renderizado de un componente.",
    },
  },
  {
    slug: "rendered-fewer-hooks",
    language: "javascript",
    related: ["invalid-hook-call", "too-many-re-renders", "cannot-update-during-rendering"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function UserCard({ user }) {
  if (!user) return null; // early return BEFORE hooks
  const [liked, setLiked] = useState(false);
  return <div onClick={() => setLiked(true)}>{user.name}</div>;
}`,
        output: `Error: Rendered fewer hooks than expected. This may be caused by an accidental early return statement.`,
        fixCode: `function UserCard({ user }) {
  const [liked, setLiked] = useState(false); // hook BEFORE early return
  if (!user) return null;
  return <div onClick={() => setLiked(true)}>{user.name}</div>;
}`,
      },
    ],
    en: {
      name: "Rendered Fewer Hooks Than Expected",
      definition: "React tracks hooks by their call order. If the number of hooks called changes between renders (because of an early return or conditional hook call), React throws this error. The Rules of Hooks require that every render calls the same hooks in the same order.",
      causes: [
        "An early return statement before all hook calls.",
        "A hook called inside an if/else block that only executes sometimes.",
        "A hook called inside a try/catch that is skipped when no error occurs.",
        "A component that conditionally renders completely different sets of hooks.",
      ],
      fix: "Always call all hooks at the top of the component before any conditional returns. Move the early return after all hook declarations. Use the hook's internal logic (if conditions inside the hook body) to handle conditional behavior.",
    },
    es: {
      name: "Rendered Fewer Hooks Than Expected",
      definition: "React rastrea los hooks por su orden de llamada. Si el número de hooks llamados cambia entre renderizados (debido a un return anticipado o una llamada a hook condicional), React lanza este error. Las reglas de los hooks requieren que cada renderizado llame a los mismos hooks en el mismo orden.",
      causes: [
        "Una sentencia return anticipada antes de todas las llamadas a hooks.",
        "Un hook llamado dentro de un bloque if/else que solo se ejecuta a veces.",
        "Un hook llamado dentro de un try/catch que se omite cuando no hay error.",
        "Un componente que renderiza condicionalmente conjuntos completamente diferentes de hooks.",
      ],
      fix: "Siempre llama a todos los hooks al principio del componente antes de cualquier return condicional. Mueve el return anticipado después de todas las declaraciones de hooks. Usa la lógica interna del hook (condiciones if dentro del cuerpo del hook) para manejar el comportamiento condicional.",
    },
  },
  {
    slug: "useeffect-missing-dependency",
    language: "javascript",
    related: ["invalid-hook-call", "too-many-re-renders", "rendered-fewer-hooks"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser(userId).then(setUser);
  }, []); // userId missing from deps array`,
        output: `// ESLint warning: React Hook useEffect has a missing dependency: 'userId'.
// Bug: profile never refreshes when userId prop changes.`,
        fixCode: `function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchUser(userId).then(setUser);
  }, [userId]); // re-runs when userId changes`,
      },
    ],
    en: {
      name: "useEffect Missing Dependency",
      definition: "A missing dependency in useEffect's dependency array causes a stale closure bug: the effect captures an outdated value of a variable and continues using it even after the variable has changed. This is one of the most common React bugs and is caught by the react-hooks/exhaustive-deps ESLint rule.",
      causes: [
        "A prop or state variable used inside useEffect is omitted from the dependency array.",
        "A function used inside useEffect is recreated on every render but not included in deps.",
        "Using an empty dependency array ([]) but reading props or state inside the effect.",
      ],
      fix: "Add all variables referenced inside useEffect to the dependency array. If the lint rule flags a function, move the function inside the effect or wrap it in useCallback. The empty array ([]) is only correct when the effect truly should run once and uses no reactive values.",
    },
    es: {
      name: "useEffect con dependencia faltante",
      definition: "Una dependencia faltante en el array de dependencias de useEffect causa un bug de clausura obsoleta: el efecto captura un valor desactualizado de una variable y continúa usándolo incluso después de que la variable haya cambiado. Este es uno de los bugs más comunes de React y es detectado por la regla ESLint react-hooks/exhaustive-deps.",
      causes: [
        "Una prop o variable de estado usada dentro de useEffect se omite del array de dependencias.",
        "Una función usada dentro de useEffect se recrea en cada renderizado pero no se incluye en las deps.",
        "Usar un array de dependencias vacío ([]) pero leer props o estado dentro del efecto.",
      ],
      fix: "Agrega todas las variables referenciadas dentro de useEffect al array de dependencias. Si la regla de lint marca una función, mueve la función dentro del efecto o envuélvela en useCallback. El array vacío ([]) solo es correcto cuando el efecto verdaderamente debe ejecutarse una vez y no usa valores reactivos.",
    },
  },
  {
    slug: "context-without-provider",
    language: "javascript",
    related: ["invalid-hook-call", "useeffect-missing-dependency"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const ThemeContext = createContext(null);

function Button() {
  const theme = useContext(ThemeContext); // no Provider above
  return <button style={{ color: theme.primary }}>Click</button>;
}`,
        output: `TypeError: Cannot read properties of null (reading 'primary')`,
        fixCode: `function App() {
  return (
    <ThemeContext.Provider value={{ primary: "blue" }}>
      <Button />
    </ThemeContext.Provider>
  );
}`,
      },
    ],
    en: {
      name: "Context Without Provider",
      definition: "useContext() returns the default value passed to createContext() when there is no matching Provider in the component tree above it. If the default value is null or undefined and you access properties on it, you get a TypeError at runtime.",
      causes: [
        "The component using useContext is rendered outside the Provider tree.",
        "The Provider is placed too low in the component tree, missing some consumers.",
        "createContext() was called with null as the default and no Provider wraps the consumer.",
        "The Provider and the consumer are in different React roots.",
      ],
      fix: "Ensure the Provider wraps all components that consume the context. Provide a meaningful default value to createContext() so the app degrades gracefully without a Provider. Create a custom hook that throws a clear error message if the context value is null.",
    },
    es: {
      name: "Context sin Provider",
      definition: "useContext() devuelve el valor predeterminado pasado a createContext() cuando no hay un Provider coincidente en el árbol de componentes por encima de él. Si el valor predeterminado es null o undefined y accedes a propiedades sobre él, obtienes un TypeError en tiempo de ejecución.",
      causes: [
        "El componente que usa useContext se renderiza fuera del árbol del Provider.",
        "El Provider se coloca demasiado abajo en el árbol de componentes, perdiendo algunos consumidores.",
        "createContext() se llamó con null como predeterminado y ningún Provider envuelve al consumidor.",
        "El Provider y el consumidor están en diferentes raíces React.",
      ],
      fix: "Asegúrate de que el Provider envuelva todos los componentes que consumen el contexto. Proporciona un valor predeterminado significativo a createContext() para que la aplicación degrade correctamente sin un Provider. Crea un hook personalizado que lance un mensaje de error claro si el valor del contexto es null.",
    },
  },
  {
    slug: "econnreset",
    language: "javascript",
    related: ["connectionerror", "socket-hang-up", "fetch-network-error"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const http = require("http");
const req = http.get("http://example.com/large-file", (res) => {
  res.on("data", () => {});
});
// Remote server closes the connection mid-transfer`,
        output: `Error: read ECONNRESET
    at TLSSocket.onConnectEnd (_tls_wrap.js:...)
    errno: -54,
    code: 'ECONNRESET',
    syscall: 'read'`,
        fixCode: `const http = require("http");
const req = http.get("http://example.com/large-file", (res) => {
  res.on("data", () => {});
  res.on("error", (err) => console.error("Response error:", err));
});
req.on("error", (err) => {
  if (err.code === "ECONNRESET") {
    console.error("Connection reset by peer, retrying...");
  }
});`,
      },
    ],
    en: {
      name: "ECONNRESET",
      definition: "ECONNRESET is a Node.js network error that occurs when a TCP connection is forcibly closed by the remote peer while data is still being transferred. Unlike ECONNREFUSED (connection rejected before it starts), ECONNRESET happens mid-connection.",
      causes: [
        "The remote server crashes or restarts while a request is in progress.",
        "A load balancer or proxy has a shorter idle timeout than your client.",
        "The server sends a TCP RST packet to close the connection abruptly.",
        "Network equipment (firewalls, NAT) drops an idle connection.",
      ],
      fix: "Implement retry logic with exponential backoff for transient ECONNRESET errors. Set appropriate keep-alive and timeout settings on your HTTP agent. Monitor for patterns (all requests to one server resetting) to distinguish infrastructure issues from code bugs.",
    },
    es: {
      name: "ECONNRESET",
      definition: "ECONNRESET es un error de red de Node.js que ocurre cuando una conexión TCP es cerrada forzosamente por el par remoto mientras los datos aún se están transfiriendo. A diferencia de ECONNREFUSED (conexión rechazada antes de comenzar), ECONNRESET ocurre durante la conexión.",
      causes: [
        "El servidor remoto se bloquea o reinicia mientras una solicitud está en progreso.",
        "Un balanceador de carga o proxy tiene un timeout de inactividad más corto que tu cliente.",
        "El servidor envía un paquete TCP RST para cerrar la conexión abruptamente.",
        "Equipos de red (firewalls, NAT) descartan una conexión inactiva.",
      ],
      fix: "Implementa lógica de reintento con retroceso exponencial para errores ECONNRESET transitorios. Establece configuraciones apropiadas de keep-alive y timeout en tu agente HTTP. Monitorea patrones (todas las solicitudes a un servidor reiniciándose) para distinguir problemas de infraestructura de bugs en el código.",
    },
  },
  {
    slug: "etimedout",
    language: "javascript",
    related: ["timeouterror", "econnreset", "fetch-network-error"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const axios = require("axios");
await axios.get("https://10.255.255.1/api", { timeout: 3000 });`,
        output: `Error: timeout of 3000ms exceeded
    code: 'ETIMEDOUT',
    errno: 'ETIMEDOUT'`,
        fixCode: `const axios = require("axios");
try {
  const res = await axios.get("https://api.example.com/data", {
    timeout: 5000,
  });
} catch (err) {
  if (err.code === "ETIMEDOUT") {
    console.error("Request timed out");
  }
}`,
      },
    ],
    en: {
      name: "ETIMEDOUT",
      definition: "ETIMEDOUT is a Node.js network error code indicating that a network operation (connection attempt or data transfer) did not complete within the allowed time. It is the Node.js equivalent of Python's TimeoutError and is distinct from ECONNRESET.",
      causes: [
        "The remote host is unreachable and SYN packets are dropped (not rejected).",
        "A connection timeout fires before the TCP handshake completes.",
        "A read timeout fires because the server accepted the connection but never responded.",
        "An overloaded server queue never processes the request.",
      ],
      fix: "Set explicit timeouts on all outbound network calls. Distinguish between connection timeouts (server unreachable) and read timeouts (server slow). Implement circuit breakers for dependencies that frequently time out.",
    },
    es: {
      name: "ETIMEDOUT",
      definition: "ETIMEDOUT es un código de error de red de Node.js que indica que una operación de red (intento de conexión o transferencia de datos) no se completó dentro del tiempo permitido. Es el equivalente de Node.js al TimeoutError de Python y es distinto de ECONNRESET.",
      causes: [
        "El host remoto es inalcanzable y los paquetes SYN se descartan (no se rechazan).",
        "Un timeout de conexión se dispara antes de que se complete el handshake TCP.",
        "Un timeout de lectura se dispara porque el servidor aceptó la conexión pero nunca respondió.",
        "Una cola de servidor sobrecargada nunca procesa la solicitud.",
      ],
      fix: "Establece timeouts explícitos en todas las llamadas de red salientes. Distingue entre timeouts de conexión (servidor inalcanzable) y timeouts de lectura (servidor lento). Implementa circuit breakers para dependencias que frecuentemente se agotan.",
    },
  },
  {
    slug: "heap-out-of-memory",
    language: "javascript",
    related: ["memoryerror", "max-event-listeners", "event-listener-memory-leak"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const data = [];
while (true) {
  data.push(new Array(10000).fill("x"));
}`,
        output: `FATAL ERROR: Reached heap limit Allocation failed - JavaScript heap out of memory
 1: 0xb7c2e0 node::Abort() [node]
...
Aborted (core dumped)`,
        fixCode: `// Increase heap size as a short-term fix
// node --max-old-space-size=4096 app.js

// Long-term: process data in streams instead
const { Readable } = require("stream");
const readable = Readable.from(generateData());
readable.on("data", (chunk) => process(chunk));`,
      },
    ],
    en: {
      name: "JavaScript Heap Out of Memory",
      definition: "This fatal error crashes the Node.js process when the V8 JavaScript heap is exhausted. Unlike most errors, it cannot be caught with try/catch because it is a hard process abort. The default heap size is roughly 1.5 GB on 64-bit systems.",
      causes: [
        "Accumulating large amounts of data in memory instead of streaming.",
        "A memory leak from closures, event listeners, or global caches that grow unboundedly.",
        "Loading an entire large file or database result set into memory at once.",
        "The heap size is insufficient for the workload and needs to be increased.",
      ],
      fix: "Use streams and generators to process data incrementally. Profile memory with --inspect and Chrome DevTools heap snapshots to find leaks. Increase heap size with --max-old-space-size as a temporary measure while fixing the root cause.",
    },
    es: {
      name: "Heap de JavaScript sin memoria",
      definition: "Este error fatal bloquea el proceso Node.js cuando el heap de JavaScript V8 se agota. A diferencia de la mayoría de los errores, no puede capturarse con try/catch porque es un abort duro del proceso. El tamaño del heap predeterminado es aproximadamente 1.5 GB en sistemas de 64 bits.",
      causes: [
        "Acumular grandes cantidades de datos en memoria en lugar de transmitirlos.",
        "Una fuga de memoria de clausuras, escuchadores de eventos o cachés globales que crecen sin límite.",
        "Cargar un archivo grande completo o conjunto de resultados de base de datos en memoria a la vez.",
        "El tamaño del heap es insuficiente para la carga de trabajo y necesita aumentarse.",
      ],
      fix: "Usa streams y generadores para procesar datos de forma incremental. Perfila la memoria con --inspect y snapshots del heap de Chrome DevTools para encontrar fugas. Aumenta el tamaño del heap con --max-old-space-size como medida temporal mientras corriges la causa raíz.",
    },
  },
  {
    slug: "err-require-esm",
    language: "javascript",
    related: ["modulenotfounderror", "err-module-not-found", "err-package-path-not-exported"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `// In a CommonJS file (.js without "type":"module")
const chalk = require("chalk"); // chalk v5+ is ESM-only`,
        output: `Error [ERR_REQUIRE_ESM]: require() of ES Module node_modules/chalk/source/index.js not supported.
Instead change the require of index.js in ... to a dynamic import() which is available in all CommonJS modules.`,
        fixCode: `// Option 1: use dynamic import
const chalk = await import("chalk").then(m => m.default);

// Option 2: downgrade to a CommonJS version (e.g. chalk@4)
// npm install chalk@4`,
      },
    ],
    en: {
      name: "ERR_REQUIRE_ESM",
      definition: "Node.js throws ERR_REQUIRE_ESM when a CommonJS require() call tries to load an ES Module. CommonJS and ES Modules have different loading mechanisms, and Node.js does not allow synchronous require() to load async ES Modules.",
      causes: [
        "A popular package (chalk, node-fetch, etc.) released a new major version as ESM-only.",
        "A .mjs file or a package with 'type': 'module' is required from a CommonJS module.",
        "Migrating a project to ESM partway and mixing require() and import.",
      ],
      fix: "Replace require() with dynamic import(): const mod = await import('pkg'). Alternatively, pin to the last CommonJS version of the package (e.g. chalk@4). For greenfield projects, migrate fully to ESM by adding 'type': 'module' to package.json.",
    },
    es: {
      name: "ERR_REQUIRE_ESM",
      definition: "Node.js lanza ERR_REQUIRE_ESM cuando una llamada CommonJS require() intenta cargar un Módulo ES. CommonJS y los Módulos ES tienen mecanismos de carga diferentes, y Node.js no permite que require() sincrónico cargue Módulos ES asíncronos.",
      causes: [
        "Un paquete popular (chalk, node-fetch, etc.) lanzó una nueva versión mayor como solo ESM.",
        "Un archivo .mjs o un paquete con 'type': 'module' es requerido desde un módulo CommonJS.",
        "Migrar un proyecto a ESM parcialmente y mezclar require() e import.",
      ],
      fix: "Reemplaza require() con import() dinámico: const mod = await import('pkg'). Alternativamente, fija la última versión CommonJS del paquete (ej. chalk@4). Para proyectos nuevos, migra completamente a ESM agregando 'type': 'module' a package.json.",
    },
  },
  {
    slug: "err-invalid-arg-type",
    language: "javascript",
    related: ["typeerror", "ts-implicit-any", "valueerror"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const fs = require("fs");
fs.readFile(123, "utf8", (err, data) => console.log(data));`,
        output: `TypeError [ERR_INVALID_ARG_TYPE]: The "path" argument must be of type string or an instance of Buffer or URL. Received type number (123)`,
        fixCode: `const fs = require("fs");
fs.readFile("./data.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});`,
      },
    ],
    en: {
      name: "ERR_INVALID_ARG_TYPE",
      definition: "Node.js throws ERR_INVALID_ARG_TYPE when a built-in API function receives an argument of the wrong type. The error message specifies the argument name, the expected type(s), and the actual value received.",
      causes: [
        "Passing a number where a file path string is expected.",
        "Passing undefined or null to a function that requires a Buffer or string.",
        "A variable holding the wrong type due to an earlier logic error.",
        "Destructuring the wrong property from an object before passing it to an API.",
      ],
      fix: "Read the error message carefully: it names the argument and the expected type. Validate input types before passing them to Node.js APIs. Use TypeScript or JSDoc types to catch these mismatches at development time.",
    },
    es: {
      name: "ERR_INVALID_ARG_TYPE",
      definition: "Node.js lanza ERR_INVALID_ARG_TYPE cuando una función de API incorporada recibe un argumento del tipo incorrecto. El mensaje de error especifica el nombre del argumento, los tipos esperados y el valor real recibido.",
      causes: [
        "Pasar un número donde se espera una cadena de ruta de archivo.",
        "Pasar undefined o null a una función que requiere un Buffer o cadena.",
        "Una variable que contiene el tipo incorrecto debido a un error de lógica anterior.",
        "Desestructurar la propiedad incorrecta de un objeto antes de pasarla a una API.",
      ],
      fix: "Lee el mensaje de error cuidadosamente: nombra el argumento y el tipo esperado. Valida los tipos de entrada antes de pasarlos a las APIs de Node.js. Usa TypeScript o tipos JSDoc para detectar estos desajustes en tiempo de desarrollo.",
    },
  },
  {
    slug: "npm-peer-dep-conflict",
    language: "javascript",
    related: ["modulenotfounderror", "err-module-not-found", "err-require-esm"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `npm install some-plugin`,
        output: `npm warn ERESOLVE overriding peer dependency
npm error code ERESOLVE
npm error While resolving: some-plugin@2.0.0
npm error Found: react@17.0.2
npm error node_modules/react
npm error   react@"17.0.2"
npm error
npm error Could not resolve dependency:
npm error peer react@"^18.0.0" required by some-plugin@2.0.0`,
        fixCode: `# Option 1: upgrade the peer dependency
npm install react@18

# Option 2: use legacy peer dep resolution (use with caution)
npm install some-plugin --legacy-peer-deps

# Option 3: use a version of the plugin compatible with your React version
npm install some-plugin@1.x`,
      },
    ],
    en: {
      name: "npm Peer Dependency Conflict",
      definition: "npm throws a peer dependency conflict (ERESOLVE) when a package requires a specific version of another package that is incompatible with what is currently installed. npm v7+ treats unresolved peer dependencies as hard errors by default.",
      causes: [
        "A plugin or library requires a newer major version of a peer dependency than you have.",
        "Two packages in your dependency tree require conflicting versions of the same peer.",
        "Upgrading one package without upgrading its peers.",
        "A package has not been updated to support the latest major version of its peer.",
      ],
      fix: "Upgrade your version of the peer dependency if possible. Pin to an older version of the package that supports your current stack. Use --legacy-peer-deps only as a last resort and test thoroughly. Use npm ls to visualize the dependency graph.",
    },
    es: {
      name: "Conflicto de dependencia de peer en npm",
      definition: "npm lanza un conflicto de dependencia de peer (ERESOLVE) cuando un paquete requiere una versión específica de otro paquete que es incompatible con lo que está instalado actualmente. npm v7+ trata las dependencias de peer no resueltas como errores graves por defecto.",
      causes: [
        "Un plugin o librería requiere una versión mayor más nueva de una dependencia de peer que la que tienes.",
        "Dos paquetes en tu árbol de dependencias requieren versiones conflictivas del mismo peer.",
        "Actualizar un paquete sin actualizar sus peers.",
        "Un paquete no se ha actualizado para soportar la última versión mayor de su peer.",
      ],
      fix: "Actualiza tu versión de la dependencia de peer si es posible. Fija una versión anterior del paquete que soporte tu stack actual. Usa --legacy-peer-deps solo como último recurso y prueba exhaustivamente. Usa npm ls para visualizar el grafo de dependencias.",
    },
  },
  {
    slug: "socket-hang-up",
    language: "javascript",
    related: ["econnreset", "etimedout", "fetch-network-error"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const http = require("http");
const req = http.get("http://example.com/api", (res) => {
  res.resume();
});
req.end();
// Server closes connection before sending full response`,
        output: `Error: socket hang up
    code: 'ECONNRESET'`,
        fixCode: `const http = require("http");
const req = http.get("http://example.com/api", (res) => {
  let body = "";
  res.on("data", (chunk) => { body += chunk; });
  res.on("end", () => console.log(body));
});
req.on("error", (err) => {
  console.error("Request failed:", err.message);
});`,
      },
    ],
    en: {
      name: "Socket Hang Up",
      definition: "The 'socket hang up' error occurs in Node.js when an HTTP connection is closed by the server before a complete response is received. It is closely related to ECONNRESET and typically means the server closed the socket prematurely.",
      causes: [
        "The server closes the connection before finishing the response body.",
        "A reverse proxy (nginx, load balancer) times out and terminates the connection.",
        "The server crashes while processing the request.",
        "Not draining the request body on the server side causes the client to time out.",
      ],
      fix: "Always attach an 'error' event handler to Node.js HTTP requests. Implement retry logic for idempotent requests. Check server-side logs to determine why the connection is being closed early. Increase proxy timeout settings if the server needs more processing time.",
    },
    es: {
      name: "Socket Hang Up",
      definition: "El error 'socket hang up' ocurre en Node.js cuando el servidor cierra una conexión HTTP antes de que se reciba una respuesta completa. Está estrechamente relacionado con ECONNRESET y típicamente significa que el servidor cerró el socket prematuramente.",
      causes: [
        "El servidor cierra la conexión antes de terminar el cuerpo de la respuesta.",
        "Un proxy inverso (nginx, balanceador de carga) se agota y termina la conexión.",
        "El servidor se bloquea mientras procesa la solicitud.",
        "No vaciar el cuerpo de la solicitud en el lado del servidor hace que el cliente se agote.",
      ],
      fix: "Siempre adjunta un manejador de evento 'error' a las solicitudes HTTP de Node.js. Implementa lógica de reintento para solicitudes idempotentes. Verifica los logs del servidor para determinar por qué se cierra la conexión anticipadamente. Aumenta la configuración de timeout del proxy si el servidor necesita más tiempo de procesamiento.",
    },
  },
  {
    slug: "spawn-enoent",
    language: "javascript",
    related: ["enoent", "filenotfounderror", "called-process-error"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const { spawn } = require("child_process");
const proc = spawn("python", ["script.py"]);
proc.on("error", console.error);`,
        output: `Error: spawn python ENOENT
    errno: -2,
    code: 'ENOENT',
    syscall: 'spawn python',
    path: 'python'`,
        fixCode: `const { spawn } = require("child_process");
// Use 'python3' on systems where python3 is the correct binary
const proc = spawn("python3", ["script.py"]);
proc.on("error", (err) => {
  if (err.code === "ENOENT") {
    console.error("python3 not found in PATH");
  }
});`,
      },
    ],
    en: {
      name: "spawn ENOENT",
      definition: "Node.js throws a spawn ENOENT error when child_process.spawn() cannot find the executable specified. This is the process spawning equivalent of ENOENT for files: the binary does not exist at any location in the system PATH.",
      causes: [
        "The executable name is wrong or uses a different name on this OS (python vs python3).",
        "The tool is not installed on the system.",
        "The tool is installed but not in the PATH environment variable.",
        "On Windows, missing the .exe extension or using Unix-style paths.",
      ],
      fix: "Verify the executable exists with which <command> (Unix) or where <command> (Windows). Use the full absolute path to the executable. Ensure the required tool is installed as part of your CI/CD setup. Use process.env.PATH to debug what directories are searched.",
    },
    es: {
      name: "spawn ENOENT",
      definition: "Node.js lanza un error spawn ENOENT cuando child_process.spawn() no puede encontrar el ejecutable especificado. Este es el equivalente del proceso de spawn de ENOENT para archivos: el binario no existe en ninguna ubicación del PATH del sistema.",
      causes: [
        "El nombre del ejecutable es incorrecto o usa un nombre diferente en este SO (python vs python3).",
        "La herramienta no está instalada en el sistema.",
        "La herramienta está instalada pero no está en la variable de entorno PATH.",
        "En Windows, falta la extensión .exe o se usan rutas de estilo Unix.",
      ],
      fix: "Verifica que el ejecutable exista con which <comando> (Unix) o where <comando> (Windows). Usa la ruta absoluta completa al ejecutable. Asegúrate de que la herramienta requerida esté instalada como parte de tu configuración CI/CD. Usa process.env.PATH para depurar qué directorios se buscan.",
    },
  },
  {
    slug: "max-event-listeners",
    language: "javascript",
    related: ["event-listener-memory-leak", "econnreset", "heap-out-of-memory"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `const EventEmitter = require("events");
const emitter = new EventEmitter();

for (let i = 0; i < 20; i++) {
  emitter.on("data", () => console.log("received"));
}`,
        output: `(node:12345) MaxListenersExceededWarning: Possible EventEmitter memory leak detected.
11 data listeners added to [EventEmitter]. Use emitter.setMaxListeners() to increase limit`,
        fixCode: `const EventEmitter = require("events");
const emitter = new EventEmitter();

function handleData() {
  console.log("received");
}
emitter.on("data", handleData);

// When done:
emitter.off("data", handleData);`,
      },
    ],
    en: {
      name: "MaxListenersExceededWarning",
      definition: "Node.js emits this warning when more than 10 listeners (the default maximum) are added to a single event on an EventEmitter. It is a warning, not an error, designed to help detect potential memory leaks from forgotten listener removal.",
      causes: [
        "Listeners are added in a loop or on every request without being removed.",
        "A function that attaches a listener is called multiple times without cleanup.",
        "Third-party libraries attach listeners to shared emitters without removing them.",
      ],
      fix: "Remove listeners when they are no longer needed with .off() or .removeListener(). Use .once() for one-shot listeners. If you genuinely need more than 10 listeners, call emitter.setMaxListeners(n). Treat the warning as a signal to review your listener lifecycle.",
    },
    es: {
      name: "MaxListenersExceededWarning",
      definition: "Node.js emite esta advertencia cuando se agregan más de 10 escuchadores (el máximo predeterminado) a un solo evento en un EventEmitter. Es una advertencia, no un error, diseñada para ayudar a detectar posibles fugas de memoria por la falta de eliminación de escuchadores.",
      causes: [
        "Los escuchadores se agregan en un bucle o en cada solicitud sin ser eliminados.",
        "Una función que adjunta un escuchador se llama múltiples veces sin limpieza.",
        "Librerías de terceros adjuntan escuchadores a emisores compartidos sin eliminarlos.",
      ],
      fix: "Elimina los escuchadores cuando ya no sean necesarios con .off() o .removeListener(). Usa .once() para escuchadores de un solo uso. Si genuinamente necesitas más de 10 escuchadores, llama a emitter.setMaxListeners(n). Trata la advertencia como una señal para revisar el ciclo de vida de tus escuchadores.",
    },
  },
  {
    slug: "err-package-path-not-exported",
    language: "javascript",
    related: ["err-require-esm", "modulenotfounderror", "err-module-not-found"],
    examples: [
      {
        programmingLanguage: "javascript",
        triggerCode: `import utils from "some-package/internal/utils";`,
        output: `Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: Package subpath './internal/utils' is not defined by "exports" in node_modules/some-package/package.json`,
        fixCode: `// Use only the public exports the package defines
import utils from "some-package/utils";

// Or import from the main entry point
import { utils } from "some-package";`,
      },
    ],
    en: {
      name: "ERR_PACKAGE_PATH_NOT_EXPORTED",
      definition: "Node.js throws ERR_PACKAGE_PATH_NOT_EXPORTED when you try to import a file path from a package that uses the 'exports' field in package.json to restrict which paths are publicly accessible. Only paths listed in 'exports' can be imported.",
      causes: [
        "Importing an internal implementation file that the package author intentionally hides.",
        "A package migrated to strict exports and your import path is no longer valid.",
        "Referencing a path from documentation that was valid in an older version.",
        "A monorepo sub-package path that is not re-exported from the root.",
      ],
      fix: "Check the package's package.json exports field and README for the correct import paths. Use only the public API the package exposes. If you need an internal utility, fork the package or ask the maintainer to export it. Avoid deep imports into third-party packages.",
    },
    es: {
      name: "ERR_PACKAGE_PATH_NOT_EXPORTED",
      definition: "Node.js lanza ERR_PACKAGE_PATH_NOT_EXPORTED cuando intentas importar una ruta de archivo de un paquete que usa el campo 'exports' en package.json para restringir qué rutas son accesibles públicamente. Solo las rutas listadas en 'exports' pueden importarse.",
      causes: [
        "Importar un archivo de implementación interno que el autor del paquete oculta intencionalmente.",
        "Un paquete migró a exports estrictos y tu ruta de importación ya no es válida.",
        "Referenciar una ruta de documentación que era válida en una versión anterior.",
        "Una ruta de sub-paquete de monorepo que no se re-exporta desde la raíz.",
      ],
      fix: "Verifica el campo exports de package.json del paquete y el README para las rutas de importación correctas. Usa solo la API pública que expone el paquete. Si necesitas una utilidad interna, haz un fork del paquete o pide al mantenedor que la exporte. Evita las importaciones profundas en paquetes de terceros.",
    },
  },
];
