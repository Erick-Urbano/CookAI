BASE_NUTRICIONAL = {
    "huevo": {
        "calorias": 70,
        "proteina": 6,
    },
    "arroz": {
        "calorias": 130,
        "proteina": 2,
    },
    "pollo": {
        "calorias": 165,
        "proteina": 31,
    },
    "tomate": {
        "calorias": 18,
        "proteina": 1,
    },
    "queso": {
        "calorias": 113,
        "proteina": 7,
    },
    "atun": {
        "calorias": 132,
        "proteina": 28,
    },
    "papa": {
        "calorias": 77,
        "proteina": 2,
    },
}


def calcular_nutricion(ingredientes_lista):

    total_calorias = 0
    total_proteina = 0

    ingredientes_detectados = []

    for ingrediente in ingredientes_lista:

        ingrediente = ingrediente.strip().lower()

        if ingrediente in BASE_NUTRICIONAL:

            data = BASE_NUTRICIONAL[ingrediente]

            total_calorias += data["calorias"]
            total_proteina += data["proteina"]

            ingredientes_detectados.append({
                "ingrediente": ingrediente,
                "calorias": data["calorias"],
                "proteina": data["proteina"],
            })

    return {
        "ingredientes_detectados": ingredientes_detectados,
        "total_calorias": total_calorias,
        "total_proteina": total_proteina,
    }