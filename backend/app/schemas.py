from pydantic import BaseModel, Field
from typing import List, Optional, Literal


MetodoLiteral = Literal[
    "trapezoidal",
    "boole",
    "simpson_3_8",
    "simpson_1_3",
    "simpson_abierto",
]


class IntegralRequest(BaseModel):
    funcion: str = Field(..., description="Expresion en variable x, ej: 'x**2 + sin(x)'")
    a: float = Field(..., description="Limite inferior")
    b: float = Field(..., description="Limite superior")
    n: int = Field(..., ge=1, description="Numero de particiones")
    metodo: MetodoLiteral


class CompararRequest(BaseModel):
    funcion: str
    a: float
    b: float
    n: int = Field(..., ge=2)


class PasoCalculo(BaseModel):
    indice: int
    x: float
    fx: float
    coeficiente: float
    contribucion: float


class MetodoResultado(BaseModel):
    metodo: str
    nombre: str
    valor_aproximado: float
    valor_real: Optional[float]
    error_porcentual: Optional[float]
    delta: float
    n_usado: int
    pasos: List[PasoCalculo]
    formula_aplicada: str


class PuntoCurva(BaseModel):
    x: float
    y: float


class CompararResponse(BaseModel):
    funcion: str
    a: float
    b: float
    n: int
    valor_real: Optional[float]
    valor_real_str: Optional[str]
    resultados: List[MetodoResultado]
    mejor_metodo: str
    curva: List[PuntoCurva]
