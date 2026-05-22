// Convierte notacion matematica "amigable" del usuario a sintaxis SymPy.
//
//   x²  -> x**2          x³  -> x**3
//   x^n -> x**n          √x  -> sqrt(x)
//   π   -> pi            ·   -> *
//   ln  -> log           Log -> log10  (que abajo expande a log(x, 10))
//   e^x -> exp(x)        2x  -> 2*x   (multiplicacion implicita, ya soportada por sympy)
//
// El backend acepta SymPy estandar; aqui solo "limpiamos" caracteres bonitos.

const SUPERSCRIPTS = {
  "⁰": "0", "¹": "1", "²": "2", "³": "3", "⁴": "4",
  "⁵": "5", "⁶": "6", "⁷": "7", "⁸": "8", "⁹": "9",
};

export function normalizarExpresion(input) {
  if (!input) return "";
  let s = input;

  // unicode → ascii
  s = s.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (c) => `**${SUPERSCRIPTS[c]}`);
  s = s.replace(/π/g, "pi");
  s = s.replace(/·|×/g, "*");
  s = s.replace(/√/g, "sqrt");

  // ^  -> **
  s = s.replace(/\^/g, "**");

  // Log( con L mayuscula → log10  (pero NO toques "log(" minuscula)
  s = s.replace(/\bLog\s*\(/g, "log10(");
  // ln(  -> log(   (ln es alias del natural)
  s = s.replace(/\bln\s*\(/g, "log(");

  // log10(x) no existe en sympy; lo expandimos a log(x, 10)
  s = s.replace(/\blog10\s*\(([^()]+)\)/g, "log($1, 10)");

  // e^(...)  o  e^x → exp(...)
  // solo si "e" es palabra suelta
  s = s.replace(/\be\s*\*\*\s*\(([^()]+)\)/g, "exp($1)");
  s = s.replace(/\be\s*\*\*\s*([A-Za-z0-9_.]+)/g, "exp($1)");

  return s.trim();
}
