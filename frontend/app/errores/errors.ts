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
        "Error tipografico en el nombre de la clave (por ejemplo: 'Email' en vez de 'email').",
        "La clave fue eliminada antes con del o .pop().",
        "Asumir que una clave existe sin verificarlo, por ejemplo al leer respuestas de APIs o datos del usuario.",
      ],
      fix: "Usa el metodo .get() con un valor por defecto, o verifica con el operador in antes de acceder. Si esperas que la clave siempre este presente, valida o registra los datos que construyen el diccionario.",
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
        "Un TypeError se lanza cuando se aplica una operacion a un valor del tipo incorrecto. En Python aparece comunmente al mezclar tipos incompatibles en una expresion. En JavaScript aparece cuando intentas llamar un metodo sobre null, undefined, o algo que no es una funcion.",
      causes: [
        "Mezclar strings y numeros en una expresion aritmetica sin conversion explicita (Python).",
        "Llamar un metodo sobre null o undefined (JavaScript).",
        "Pasar la cantidad incorrecta de argumentos a una funcion.",
        "Tratar un valor no iterable como si fuera iterable.",
      ],
      fix: "Convierte los valores al tipo correcto antes de usarlos (por ejemplo int(), str() en Python). En JavaScript, protegete contra null y undefined con optional chaining (?.) o verificaciones explicitas antes de llamar metodos.",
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
        "Un IndexError se lanza en Python cuando intentas acceder a una lista (u otra secuencia) usando un indice que esta fuera del rango permitido. El indice que usaste es demasiado grande o demasiado pequeno para la longitud de la secuencia.",
      causes: [
        "Acceder a un indice mayor o igual a la longitud de la lista.",
        "Usar un indice negativo que va mas alla del inicio de la lista.",
        "Errores de off-by-one al construir indices manualmente.",
        "Asumir que una lista tiene elementos cuando podria estar vacia.",
      ],
      fix: "Verifica la longitud de la lista con len() antes de acceder a un indice. Usa indexado negativo (-1 para el ultimo elemento) solo cuando la lista tenga garantizadamente elementos. Al iterar, prefiere for item in lista en lugar de aritmetica manual de indices.",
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
        "Un AttributeError se lanza en Python cuando intentas acceder o llamar a un atributo (una propiedad o metodo) que no existe en un objeto. Generalmente significa que el objeto no es del tipo esperado, o que el atributo nunca fue definido.",
      causes: [
        "Acceder a un atributo que nunca fue definido en __init__ o en el cuerpo de la clase.",
        "Llamar a un metodo que no existe en ese tipo particular (por ejemplo .sort() sobre una tupla).",
        "Una variable contiene None en lugar del objeto esperado.",
        "Error tipografico en el nombre del atributo.",
      ],
      fix: "Usa hasattr(obj, 'attr') o getattr(obj, 'attr', default) para verificar de forma segura. Asegurate de que todos los atributos esten inicializados en __init__. Si la variable podria ser None, agrega una verificacion de None antes de acceder a cualquier atributo.",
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
        "Un NameError se lanza en Python cuando intentas usar el nombre de una variable o funcion que no ha sido definida en el scope actual. Python busca el nombre en los scopes local, de cierre, global y de builtins y no lo encuentra.",
      causes: [
        "Usar una variable antes de asignarle un valor.",
        "Error tipografico en el nombre de la variable o funcion.",
        "Intentar usar un nombre que solo esta definido dentro de una funcion desde fuera de ella.",
        "Olvidar importar un modulo antes de usar su contenido.",
      ],
      fix: "Define la variable antes de usarla. Verifica la ortografia de cada nombre. Si una variable esta definida dentro de una funcion, pasala como argumento o returneala en vez de acceder a ella desde el scope externo. Usa un IDE o linter para detectar nombres no definidos rapidamente.",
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
        "Un ValueError se lanza en Python cuando una funcion recibe un argumento del tipo correcto pero con un valor inapropiado. El tipo es correcto, pero el contenido o numero real no tiene sentido para esa operacion.",
      causes: [
        "Pasar un string no numerico a int() o float().",
        "Proporcionar un valor fuera del rango valido para una operacion (por ejemplo math.sqrt(-1)).",
        "Desempaquetar una secuencia en una cantidad incorrecta de variables.",
        "Pasar un string vacio donde se requiere uno no vacio.",
      ],
      fix: "Valida los valores de entrada antes de pasarlos a funciones con requisitos estrictos. Usa try/except ValueError para manejar la entrada del usuario con gracia. Consulta la documentacion para conocer los rangos de valores validos al llamar funciones matematicas o de conversion.",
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
        "Un SyntaxError significa que el interprete o compilador no puede analizar tu codigo porque viola las reglas gramaticales del lenguaje. El codigo no esta escrito de una forma que el lenguaje entienda, por lo que no puede ni comenzar a ejecutarse.",
      causes: [
        "Faltan dos puntos al final de una sentencia def, if, for o while (Python).",
        "Parentesis, corchetes o llaves sin cerrar o mal emparejados.",
        "Usar una palabra reservada como nombre de variable.",
        "Olvidar una coma entre argumentos o elementos de una lista.",
      ],
      fix: "Lee el mensaje de error: apunta a la linea y caracter donde el parser se confundio. El error real suele estar una linea mas arriba. Usa un editor con resaltado de sintaxis y linting para detectar estos problemas antes de ejecutar.",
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
        "Un IndentationError es una forma especifica de SyntaxError que Python lanza cuando la indentacion de un bloque de codigo no sigue el patron esperado. Python usa la indentacion para definir bloques de codigo, por lo que espacios o tabulaciones inconsistentes causan este error.",
      causes: [
        "Mezclar tabulaciones y espacios para indentar en el mismo archivo.",
        "Usar una cantidad diferente de espacios para una linea que deberia estar al mismo nivel.",
        "Agregar o eliminar un espacio accidentalmente al editar codigo.",
        "Copiar codigo de otra fuente que usa un estilo de indentacion diferente.",
      ],
      fix: "Configura tu editor para usar solo espacios (4 espacios por nivel de indentacion es la convencion de Python). Activa 'mostrar espacios en blanco' en tu editor para detectar tabulaciones y espacios mezclados. Ejecuta tu linter o formateador (como ruff o black) para corregir la indentacion automaticamente.",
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
        "Un ImportError se lanza en Python cuando una sentencia import falla. Puede significar que el modulo en si no existe, o que el nombre especifico que intentas importar no se encuentra dentro del modulo.",
      causes: [
        "El modulo no esta instalado en el entorno Python actual.",
        "Error tipografico en el nombre del modulo o del nombre importado.",
        "Importar un nombre que no existe o fue renombrado en una version mas nueva.",
        "Importaciones circulares donde el modulo A importa B y B importa A.",
      ],
      fix: "Instala el paquete faltante con pip install <paquete>. Verifica la documentacion o el codigo fuente del modulo para confirmar los nombres exactos que exporta. Usa un entorno virtual para evitar conflictos de versiones. Para importaciones circulares, reestructura el codigo extrayendo el codigo compartido a un tercer modulo.",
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
        "Un ZeroDivisionError se lanza en Python cuando intentas dividir un numero por cero. La division por cero esta matematicamente indefinida, por lo que Python lanza este error en lugar de devolver un resultado.",
      causes: [
        "La variable del denominador es cero, frecuentemente por datos vacios (por ejemplo dividir por un conteo cuando no hay elementos).",
        "Una entrada del usuario que resulta en cero se pasa directamente a una operacion de division.",
        "Un calculo intermedio produce cero de forma inesperada.",
        "Usar el operador modulo (%) con un divisor cero.",
      ],
      fix: "Siempre verifica que el divisor no sea cero antes de dividir. Usa una guardia (if divisor != 0) o envuelve la division en un bloque try/except ZeroDivisionError. En procesamiento de datos, decide cual debe ser el valor alternativo correcto (0, None, o un centinela personalizado).",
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
        "Acceder a una variable let o const antes de su linea de declaracion (zona muerta temporal).",
        "Error tipografico en el nombre de la variable que no coincide con ninguna variable declarada.",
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
        "Un RangeError se lanza en JavaScript cuando un valor no esta dentro del conjunto o rango de valores permitidos para una operacion determinada. Se ve mas comunmente al crear arrays con longitudes invalidas o al llamar funciones recursivas demasiado profundamente.",
      causes: [
        "Pasar un numero negativo o no entero al constructor Array.",
        "Superar el tamano maximo del call stack con funciones recursivas profundas.",
        "Llamar a toFixed(), toPrecision() o toExponential() con cantidad de digitos fuera de rango.",
        "Usar String.prototype.repeat() con un conteo negativo o no finito.",
      ],
      fix: "Valida los valores que pasas a las funciones integradas antes de llamarlas. Para la recursion, agrega un caso base y verifica que la entrada se reduzca hacia ese caso base. Usa soluciones iterativas en lugar de recursivas para entradas muy grandes.",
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
        "Este error aparece en JavaScript (especialmente en Safari y React Native) cuando intentas acceder a una propiedad o llamar a un metodo sobre un valor que es null. Es una forma especifica de TypeError. El escenario mas comun es consultar un elemento del DOM que no existe todavia.",
      causes: [
        "Llamar a document.getElementById() o querySelector() para un elemento que no esta en el DOM en ese momento.",
        "Una variable que deberia contener una referencia a un objeto nunca fue asignada o fue establecida explicitamente a null.",
        "Acceder a una propiedad en el resultado de una llamada a una API antes de que los datos hayan cargado.",
        "Ejecutar consultas del DOM en un script que se ejecuta antes de que la pagina haya renderizado completamente.",
      ],
      fix: "Siempre verifica que el resultado de una consulta al DOM no sea null antes de llamar metodos sobre el. Usa optional chaining (?.) como guardia concisa. Para datos de APIs, usa renderizado condicional o estados de carga. Mueve las etiquetas script al final del body o usa DOMContentLoaded para asegurarte de que el DOM este listo.",
    },
  },
];
