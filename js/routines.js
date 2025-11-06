
const routines = {
  "perdida-peso": {
    "hombre": {
      "principiante": [
        {
          "nombre": "Rutina de cuerpo completo para principiantes",
          "descripcion": "Esta rutina está diseñada para hombres que son nuevos en el ejercicio. Se enfoca en ejercicios de cuerpo completo para maximizar la quema de calorías y construir una base de fuerza.",
          "age_range": [18, 50],
          "caloric_status": "deficit",
          "ejercicios": [
            { "nombre": "Sentadillas", "series": 3, "repeticiones": 12, "video_url": "https://www.youtube.com/watch?v=l7_B-1-q2wE" },
            { "nombre": "Flexiones", "series": 3, "repeticiones": "Tantas como sea posible", "video_url": "https://www.youtube.com/watch?v=F9FC_K32aY4" },
            { "nombre": "Plancha", "series": 3, "duracion": "30 segundos", "video_url": "https://www.youtube.com/watch?v=Zq9n_1y2w_c" },
            { "nombre": "Zancadas", "series": 3, "repeticiones": "10 por pierna", "video_url": "https://www.youtube.com/watch?v=QO_u-yG18-c" },
            { "nombre": "Remo con mancuernas", "series": 3, "repeticiones": "12 por brazo", "video_url": "https://www.youtube.com/watch?v=t_a-m6b_6sE" }
          ]
        },
        {
          "nombre": "Cardio de bajo impacto",
          "descripcion": "Ideal para hombres con sobrepeso para minimizar el impacto en las articulaciones.",
          "age_range": [18, 65],
          "caloric_status": "deficit",
          "ejercicios": [
            { "nombre": "Caminadora (inclinación)", "duracion": "30 minutos" },
            { "nombre": "Elíptica", "duracion": "20 minutos" },
            { "nombre": "Bicicleta estática", "duracion": "25 minutos" }
          ]
        },
        {
            "nombre": "Iniciación a las pesas",
            "descripcion": "Una rutina para familiarizarse con el levantamiento de pesas y activar los principales grupos musculares.",
            "ejercicios": [
                { "nombre": "Copa a dos manos", "series": 3, "repeticiones": 12 },
                { "nombre": "Press francés", "series": 3, "repeticiones": 12 },
                { "nombre": "Curl de bíceps", "series": 3, "repeticiones": 12 },
                { "nombre": "Elevaciones laterales", "series": 3, "repeticiones": 15 }
            ]
        },
        {
            "nombre": "Circuito metabólico",
            "descripcion": "Un circuito de ejercicios para elevar el metabolismo y quemar calorías de forma eficiente.",
            "ejercicios": [
                { "nombre": "Saltos de tijera", "series": 4, "duracion": "30 segundos" },
                { "nombre": "Sentadillas al aire", "series": 4, "duracion": "30 segundos" },
                { "nombre": "Escaladores", "series": 4, "duracion": "30 segundos" },
                { "nombre": "Descanso", "duracion": "30 segundos" }
            ]
        },
        {
            "nombre": "Fuerza y cardio",
            "descripcion": "Combina ejercicios de fuerza con cardio para un entrenamiento completo.",
            "ejercicios": [
                { "nombre": "Prensa", "series": 3, "repeticiones": 15 },
                { "nombre": "Correr en cinta", "duracion": "15 minutos" },
                { "nombre": "Jalón al pecho", "series": 3, "repeticiones": 12 },
                { "nombre": "Bicicleta estática", "duracion": "15 minutos" }
            ]
        }
      ],
      "intermedio": [
        {
          "nombre": "HIIT para quema de grasa",
          "descripcion": "Entrenamiento de intervalos de alta intensidad para hombres con algo de experiencia en el ejercicio.",
          "age_range": [18, 45],
          "caloric_status": "deficit",
          "ejercicios": [
            { "nombre": "Burpees", "series": 4, "repeticiones": 15, "video_url": "https://www.youtube.com/watch?v=j_5-e_Tce-g" },
            { "nombre": "Saltos de tijera", "series": 4, "repeticiones": 30, "video_url": "https://www.youtube.com/watch?v=c4DPA0k8pUg" },
            { "nombre": "Sentadillas con salto", "series": 4, "repeticiones": 20, "video_url": "https://www.youtube.com/watch?v=hLR5yG1pI-s" },
            { "nombre": "Escaladores", "series": 4, "repeticiones": 30, "video_url": "https://www.youtube.com/watch?v=89e518e9i_I" }
          ]
        },
        {
            "nombre": "Fuerza y Resistencia",
            "descripcion": "Una rutina para mejorar la fuerza y la resistencia muscular.",
            "ejercicios": [
                { "nombre": "Peso muerto", "series": 4, "repeticiones": 10 },
                { "nombre": "Press de banca", "series": 4, "repeticiones": 10 },
                { "nombre": "Dominadas", "series": 4, "repeticiones": "Tantas como sea posible" },
                { "nombre": "Fondos en paralelas", "series": 4, "repeticiones": "Tantas como sea posible" }
            ]
        },
        {
            "nombre": "Cardio avanzado",
            "descripcion": "Una rutina de cardio para quemar calorías y mejorar la capacidad cardiovascular.",
            "ejercicios": [
                { "nombre": "Correr en cinta (intervalos)", "duracion": "20 minutos" },
                { "nombre": "Remo", "duracion": "20 minutos" },
                { "nombre": "Elíptica (intervalos)", "duracion": "20 minutos" }
            ]
        },
        {
            "nombre": "Full Body con énfasis en piernas",
            "descripcion": "Entrenamiento de cuerpo completo con un enfoque especial en las piernas.",
            "ejercicios": [
                { "nombre": "Sentadillas", "series": 4, "repeticiones": 12 },
                { "nombre": "Prensa", "series": 4, "repeticiones": 15 },
                { "nombre": "Zancadas", "series": 3, "repeticiones": "12 por pierna" },
                { "nombre": "Press militar", "series": 3, "repeticiones": 10 }
            ]
        },
        {
            "nombre": "Torso y abdomen",
            "descripcion": "Rutina para fortalecer el torso y el abdomen.",
            "ejercicios": [
                { "nombre": "Press de banca inclinado", "series": 4, "repeticiones": 12 },
                { "nombre": "Remo con barra", "series": 4, "repeticiones": 12 },
                { "nombre": "Elevaciones de piernas", "series": 4, "repeticiones": 20 },
                { "nombre": "Plancha lateral", "series": 4, "duracion": "30 segundos por lado" }
            ]
        }
      ],
      "moderado": [
        {
            "nombre": "Push/Pull/Legs (PPL)",
            "descripcion": "Una rutina dividida de 3 días que trabaja diferentes grupos musculares cada día.",
            "ejercicios": [
                { "nombre": "Día 1 (Push): Press de banca, press militar, fondos", "series": 4, "repeticiones": "8-12" },
                { "nombre": "Día 2 (Pull): Dominadas, remo con barra, curl de bíceps", "series": 4, "repeticiones": "8-12" },
                { "nombre": "Día 3 (Legs): Sentadillas, peso muerto, prensa", "series": 4, "repeticiones": "8-12" }
            ]
        },
        {
            "nombre": "HIIT y fuerza",
            "descripcion": "Combina entrenamiento de alta intensidad con ejercicios de fuerza.",
            "ejercicios": [
                { "nombre": "Burpees", "series": 5, "repeticiones": 15 },
                { "nombre": "Peso muerto", "series": 3, "repeticiones": 8 },
                { "nombre": "Columpios con pesa rusa", "series": 5, "repeticiones": 20 },
                { "nombre": "Press de banca", "series": 3, "repeticiones": 8 }
            ]
        },
        {
            "nombre": "Cardio extremo",
            "descripcion": "Una rutina de cardio de alta intensidad para quemar grasa.",
            "ejercicios": [
                { "nombre": "Sprints en cinta", "series": 10, "duracion": "30 segundos" },
                { "nombre": "Saltos de caja", "series": 5, "repeticiones": 10 },
                { "nombre": "Battle ropes", "series": 5, "duracion": "30 segundos" }
            ]
        },
        {
            "nombre": "Fuerza funcional",
            "descripcion": "Ejercicios que imitan movimientos de la vida real para mejorar la fuerza funcional.",
            "ejercicios": [
                { "nombre": "Paseo del granjero", "series": 4, "distancia": "20 metros" },
                { "nombre": "Levantamiento de neumáticos", "series": 4, "repeticiones": 8 },
                { "nombre": "Empuje de trineo", "series": 4, "distancia": "20 metros" }
            ]
        },
        {
            "nombre": "Cuerpo completo con enfoque en el core",
            "descripcion": "Fortalece todo el cuerpo con un énfasis especial en el core.",
            "ejercicios": [
                { "nombre": "Sentadillas frontales", "series": 4, "repeticiones": 10 },
                { "nombre": "Plancha con peso", "series": 4, "duracion": "45 segundos" },
                { "nombre": "Ab wheel", "series": 4, "repeticiones": 15 },
                { "nombre": "Buenos días", "series": 4, "repeticiones": 12 }
            ]
        }
      ],
      "avanzado": [
        {
          "nombre": "Circuito de fuerza y cardio",
          "descripcion": "Una rutina avanzada que combina levantamiento de pesas y cardio para un máximo gasto calórico.",
          "age_range": [18, 40],
          "caloric_status": "deficit",
          "ejercicios": [
            { "nombre": "Peso muerto", "series": 3, "repeticiones": 8, "video_url": "https://www.youtube.com/watch?v=I5l4aJp-w2s" },
            { "nombre": "Press de banca", "series": 3, "repeticiones": 10, "video_url": "https://www.youtube.com/watch?v=wZc9_KjYc2w" },
            { "nombre": "Dominadas", "series": 3, "repeticiones": "Tantas como sea posible", "video_url": "https://www.youtube.com/watch?v=3w3s2k9A6fI" },
            { "nombre": "Carrera de intervalos (sprints)", "duracion": "20 minutos" }
          ]
        },
        {
            "nombre": "Entrenamiento de potencia",
            "descripcion": "Ejercicios explosivos para desarrollar potencia y quemar grasa.",
            "ejercicios": [
                { "nombre": "Arrancada", "series": 5, "repeticiones": 5 },
                { "nombre": "Dos tiempos", "series": 5, "repeticiones": 5 },
                { "nombre": "Saltos al cajón", "series": 5, "repeticiones": 8 }
            ]
        },
        {
            "nombre": "Complexes con barra",
            "descripcion": "Una serie de ejercicios con barra realizados de forma consecutiva sin descanso.",
            "ejercicios": [
                { "nombre": "Peso muerto rumano", "repeticiones": 8 },
                { "nombre": "Remo con barra", "repeticiones": 8 },
                { "nombre": "Cargada de potencia", "repeticiones": 8 },
                { "nombre": "Press militar", "repeticiones": 8 },
                { "nombre": "Sentadilla trasera", "repeticiones": 8 }
            ]
        },
        {
            "nombre": "Cardio y calistenia",
            "descripcion": "Combina cardio con ejercicios de peso corporal para un entrenamiento completo.",
            "ejercicios": [
                { "nombre": "Correr 5k", "duracion": "Variable" },
                { "nombre": "Muscle-ups", "series": 5, "repeticiones": "Tantas como sea posible" },
                { "nombre": "Pistol squats", "series": 5, "repeticiones": "8 por pierna" },
                { "nombre": "Flexiones a una mano", "series": 5, "repeticiones": "Tantas como sea posible" }
            ]
        },
        {
            "nombre": "Entrenamiento de strongman",
            "descripcion": "Ejercicios de strongman para desarrollar fuerza bruta y quemar una gran cantidad de calorías.",
            "ejercicios": [
                { "nombre": "Yugo", "series": 4, "distancia": "20 metros" },
                { "nombre": "Piedras de Atlas", "series": 4, "repeticiones": 5 },
                { "nombre": "Volteo de neumáticos", "series": 4, "repeticiones": 8 }
            ]
        }
      ]
    },
    "mujer": {
      "principiante": [
        {
          "nombre": "Rutina de tonificación para principiantes",
          "descripcion": "Esta rutina está diseñada para mujeres que son nuevas en el ejercicio. Se enfoca en tonificar los músculos y quemar grasa.",
          "age_range": [18, 50],
          "caloric_status": "deficit",
          "ejercicios": [
            { "nombre": "Sentadillas", "series": 3, "repeticiones": 15, "video_url": "https://www.youtube.com/watch?v=l7_B-1-q2wE" },
            { "nombre": "Flexiones de rodillas", "series": 3, "repeticiones": 12, "video_url": "https://www.youtube.com/watch?v=U_d_ld2-W3A" },
            { "nombre": "Plancha", "series": 3, "duracion": "45 segundos", "video_url": "https://www.youtube.com/watch?v=Zq9n_1y2w_c" },
            { "nombre": "Puente de glúteos", "series": 3, "repeticiones": 15, "video_url": "https://www.youtube.com/watch?v=h-12y3a-c3s" },
            { "nombre": "Elevaciones laterales de piernas", "series": 3, "repeticiones": "15 por pierna", "video_url": "https://www.youtube.com/watch?v=jgh63bW-2pM" }
          ]
        },
        {
          "nombre": "Cardio y baile",
          "descripcion": "Una forma divertida de quemar calorías y mejorar la coordinación.",
          "age_range": [18, 65],
          "caloric_status": "deficit",
          "ejercicios": [
            { "nombre": "Zumba", "duracion": "45 minutos" },
            { "nombre": "Aeróbicos", "duracion": "40 minutos" }
          ]
        },
        {
            "nombre": "Yoga para principiantes",
            "descripcion": "Una introducción suave al yoga para mejorar la flexibilidad y reducir el estrés.",
            "ejercicios": [
                { "nombre": "Saludo al sol", "repeticiones": 5 },
                { "nombre": "Postura del perro boca abajo", "duracion": "30 segundos" },
                { "nombre": "Postura del guerrero II", "duracion": "30 segundos por lado" }
            ]
        },
        {
            "nombre": "Circuito de peso corporal",
            "descripcion": "Un circuito de ejercicios con peso corporal para hacer en casa.",
            "ejercicios": [
                { "nombre": "Sentadillas", "series": 3, "repeticiones": 20 },
                { "nombre": "Zancadas", "series": 3, "repeticiones": "15 por pierna" },
                { "nombre": "Flexiones de rodillas", "series": 3, "repeticiones": 15 },
                { "nombre": "Abdominales", "series": 3, "repeticiones": 20 }
            ]
        },
        {
            "nombre": "Caminata y trote ligero",
            "descripcion": "Una forma sencilla de empezar a correr.",
            "ejercicios": [
                { "nombre": "Caminata rápida", "duracion": "5 minutos" },
                { "nombre": "Trote ligero", "duracion": "2 minutos" },
                { "nombre": "Caminata", "duracion": "3 minutos" },
                { "nombre": "Repetir ciclo", "repeticiones": 5 }
            ]
        }
      ],
      "intermedio": [
        {
          "nombre": "Entrenamiento de circuito para mujeres",
          "descripcion": "Un circuito de alta intensidad para mujeres que buscan un desafío.",
          "age_range": [18, 45],
          "caloric_status": "deficit",
          "ejercicios": [
            { "nombre": "Sentadillas con salto", "series": 4, "repeticiones": 20, "video_url": "https://www.youtube.com/watch?v=hLR5yG1pI-s" },
            { "nombre": "Zancadas con salto", "series": 4, "repeticiones": "15 por pierna", "video_url": "https://www.youtube.com/watch?v=J-h-Yj-w-gA" },
            { "nombre": "Flexiones", "series": 4, "repeticiones": 15, "video_url": "https://www.youtube.com/watch?v=F9FC_K32aY4" },
            { "nombre": "Plancha con elevación de brazo", "series": 4, "repeticiones": "12 por brazo", "video_url": "https://www.youtube.com/watch?v=b-H8h-T_F3s" }
          ]
        },
        {
            "nombre": "Entrenamiento de glúteos",
            "descripcion": "Una rutina para fortalecer y tonificar los glúteos.",
            "ejercicios": [
                { "nombre": "Hip thrust", "series": 4, "repeticiones": 15 },
                { "nombre": "Sentadilla búlgara", "series": 3, "repeticiones": "12 por pierna" },
                { "nombre": "Patada de glúteo", "series": 3, "repeticiones": "20 por pierna" }
            ]
        },
        {
            "nombre": "Cardio y abdomen",
            "descripcion": "Combina cardio con ejercicios abdominales para un vientre plano.",
            "ejercicios": [
                { "nombre": "Correr en cinta", "duracion": "20 minutos" },
                { "nombre": "Elevaciones de piernas", "series": 3, "repeticiones": 20 },
                { "nombre": "Plancha", "series": 3, "duracion": "1 minuto" },
                { "nombre": "Abdominales en bicicleta", "series": 3, "repeticiones": 20 }
            ]
        },
        {
            "nombre": "Full body con mancuernas",
            "descripcion": "Entrenamiento de cuerpo completo utilizando solo mancuernas.",
            "ejercicios": [
                { "nombre": "Sentadillas con mancuernas", "series": 3, "repeticiones": 15 },
                { "nombre": "Press de hombros", "series": 3, "repeticiones": 12 },
                { "nombre": "Remo con mancuerna", "series": 3, "repeticiones": "12 por brazo" },
                { "nombre": "Zancadas con mancuernas", "series": 3, "repeticiones": "10 por pierna" }
            ]
        },
        {
            "nombre": "Yoga dinámico (Vinyasa)",
            "descripcion": "Una práctica de yoga fluida para mejorar la fuerza y la flexibilidad.",
            "ejercicios": [
                { "nombre": "Secuencia de Vinyasa flow", "duracion": "45 minutos" }
            ]
        }
      ],
      "moderado": [
        {
            "nombre": "Entrenamiento de pierna y glúteo",
            "descripcion": "Una rutina intensa para desarrollar y fortalecer el tren inferior.",
            "ejercicios": [
                { "nombre": "Sentadilla libre", "series": 4, "repeticiones": 10 },
                { "nombre": "Peso muerto rumano", "series": 4, "repeticiones": 12 },
                { "nombre": "Hip thrust con barra", "series": 4, "repeticiones": 12 },
                { "nombre": "Prensa", "series": 3, "repeticiones": 15 }
            ]
        },
        {
            "nombre": "HIIT con peso corporal",
            "descripcion": "Un entrenamiento de alta intensidad que no requiere equipo.",
            "ejercicios": [
                { "nombre": "Burpees", "series": 5, "repeticiones": 20 },
                { "nombre": "Flexiones pliométricas", "series": 5, "repeticiones": 10 },
                { "nombre": "Sentadillas con salto", "series": 5, "repeticiones": 25 },
                { "nombre": "Escaladores", "series": 5, "duracion": "45 segundos" }
            ]
        },
        {
            "nombre": "Torso y hombros",
            "descripcion": "Rutina para definir y fortalecer el tren superior.",
            "ejercicios": [
                { "nombre": "Press de banca con mancuernas", "series": 4, "repeticiones": 12 },
                { "nombre": "Remo con polea baja", "series": 4, "repeticiones": 12 },
                { "nombre": "Press militar con mancuernas", "series": 4, "repeticiones": 12 },
                { "nombre": "Elevaciones laterales", "series": 3, "repeticiones": 15 }
            ]
        },
        {
            "nombre": "Cardio y core",
            "descripcion": "Combina cardio de alta intensidad con ejercicios para el core.",
            "ejercicios": [
                { "nombre": "Sprints en cinta", "series": 8, "duracion": "30 segundos" },
                { "nombre": "Plancha con desplazamiento", "series": 4, "repeticiones": 20 },
                { "nombre": "Elevaciones de rodillas al pecho", "series": 4, "repeticiones": 20 },
                { "nombre": "Giro ruso", "series": 4, "repeticiones": 20 }
            ]
        },
        {
            "nombre": "Entrenamiento funcional con kettlebell",
            "descripcion": "Una rutina con pesa rusa para un entrenamiento completo y funcional.",
            "ejercicios": [
                { "nombre": "Columpios con pesa rusa", "series": 5, "repeticiones": 20 },
                { "nombre": "Sentadilla goblet", "series": 4, "repeticiones": 15 },
                { "nombre": "Levantamiento turco", "series": 3, "repeticiones": "5 por lado" }
            ]
        }
      ],
      "avanzado": [
        {
          "nombre": "Fuerza y acondicionamiento",
          "descripcion": "Una rutina avanzada para mujeres que quieren desarrollar fuerza y resistencia.",
          "age_range": [18, 40],
          "caloric_status": "deficit",
          "ejercicios": [
            { "nombre": "Sentadilla con barra", "series": 3, "repeticiones": 10, "video_url": "https://www.youtube.com/watch?v=l7_B-1-q2wE" },
            { "nombre": "Press militar", "series": 3, "repeticiones": 12, "video_url": "https://www.youtube.com/watch?v=6-zYDwT-I8s" },
            { "nombre": "Peso muerto rumano", "series": 3, "repeticiones": 12, "video_url": "https://www.youtube.com/watch?v=0a_f-pA5_3Q" },
            { "nombre": "HIIT en cinta", "duracion": "25 minutos" }
          ]
        },
        {
            "nombre": "Entrenamiento de potencia y pliometría",
            "descripcion": "Ejercicios explosivos para mejorar la potencia y la agilidad.",
            "ejercicios": [
                { "nombre": "Saltos al cajón", "series": 5, "repeticiones": 10 },
                { "nombre": "Flexiones pliométricas", "series": 5, "repeticiones": 10 },
                { "nombre": "Lanzamiento de balón medicinal", "series": 5, "repeticiones": 12 }
            ]
        },
        {
            "nombre": "Complexes con barra para mujeres",
            "descripcion": "Una serie de ejercicios con barra para un entrenamiento metabólico intenso.",
            "ejercicios": [
                { "nombre": "Sentadilla frontal", "repeticiones": 8 },
                { "nombre": "Push press", "repeticiones": 8 },
                { "nombre": "Remo al mentón", "repeticiones": 8 },
                { "nombre": "Zancadas hacia atrás", "repeticiones": "8 por pierna" }
            ]
        },
        {
            "nombre": "Gimnasia y calistenia",
            "descripcion": "Ejercicios de gimnasia para desarrollar fuerza y control corporal.",
            "ejercicios": [
                { "nombre": "Dominadas", "series": 5, "repeticiones": "Tantas como sea posible" },
                { "nombre": "Fondos en anillas", "series": 5, "repeticiones": "Tantas como sea posible" },
                { "nombre": "L-sit", "series": 5, "duracion": "30 segundos" }
            ]
        },
        {
            "nombre": "CrossFit WOD (Workout of the Day)",
            "descripcion": "Un entrenamiento del día de CrossFit para un desafío máximo.",
            "ejercicios": [
                { "nombre": "Fran: 21-15-9 de thrusters y dominadas", "tiempo": "Por tiempo" },
                { "nombre": "Cindy: AMRAP en 20 minutos de 5 dominadas, 10 flexiones, 15 sentadillas", "rondas": "Tantas como sea posible" }
            ]
        }
      ]
    }
  },
  "ganancia-muscular": {
    "hombre": {
        "principiante": [
            {
              "nombre": "Cuerpo completo para principiantes",
              "descripcion": "Ideal para quienes inician en el gimnasio, enfocada en movimientos compuestos.",
              "age_range": [18, 50],
              "caloric_status": "surplus",
              "ejercicios": [
                { "nombre": "Sentadillas", "series": 3, "repeticiones": "8-12", "video_url": "https://www.youtube.com/watch?v=l7_B-1-q2wE" },
                { "nombre": "Press de banca", "series": 3, "repeticiones": "8-12", "video_url": "https://www.youtube.com/watch?v=wZc9_KjYc2w" },
                { "nombre": "Remo con barra", "series": 3, "repeticiones": "8-12", "video_url": "https://www.youtube.com/watch?v=t_a-m6b_6sE" },
                { "nombre": "Press militar", "series": 3, "repeticiones": "8-12", "video_url": "https://www.youtube.com/watch?v=6-zYDwT-I8s" }
              ]
            },
            {
                "nombre": "Fuerza básica 5x5",
                "descripcion": "Un programa clásico para construir una base sólida de fuerza.",
                "ejercicios": [
                    { "nombre": "Sentadillas", "series": 5, "repeticiones": 5 },
                    { "nombre": "Press de banca", "series": 5, "repeticiones": 5 },
                    { "nombre": "Peso muerto", "series": 1, "repeticiones": 5 }
                ]
            },
            {
                "nombre": "Torso/Pierna para principiantes",
                "descripcion": "Una división de 2 días para enfocarse en grupos musculares específicos.",
                "ejercicios": [
                    { "nombre": "Día 1 (Torso): Press de banca, remo con mancuernas, press militar", "series": 3, "repeticiones": "8-12" },
                    { "nombre": "Día 2 (Pierna): Sentadillas, zancadas, elevación de talones", "series": 3, "repeticiones": "10-15" }
                ]
            },
            {
                "nombre": "Full body con mancuernas",
                "descripcion": "Entrenamiento de cuerpo completo utilizando solo mancuernas.",
                "ejercicios": [
                    { "nombre": "Sentadillas con mancuernas", "series": 3, "repeticiones": 12 },
                    { "nombre": "Press de hombros", "series": 3, "repeticiones": 10 },
                    { "nombre": "Remo con mancuerna", "series": 3, "repeticiones": "10 por brazo" },
                    { "nombre": "Zancadas con mancuernas", "series": 3, "repeticiones": "10 por pierna" }
                ]
            },
            {
                "nombre": "Iniciación a la calistenia",
                "descripcion": "Ejercicios básicos de peso corporal para construir fuerza funcional.",
                "ejercicios": [
                    { "nombre": "Dominadas asistidas", "series": 3, "repeticiones": 8 },
                    { "nombre": "Flexiones", "series": 3, "repeticiones": "Tantas como sea posible" },
                    { "nombre": "Fondos en banco", "series": 3, "repeticiones": 12 }
                ]
            }
          ],
          "intermedio": [
            {
              "nombre": "Rutina dividida (Push/Pull/Legs)",
              "descripcion": "Una rutina popular para intermedios que divide los grupos musculares en tres días.",
              "age_range": [18, 45],
              "caloric_status": "surplus",
              "ejercicios": [
                { "nombre": "Día 1 (Push): Press de banca, Press inclinado, Fondos", "series": 3, "repeticiones": "10-15" },
                { "nombre": "Día 2 (Pull): Dominadas, Remo con mancuerna, Face pulls", "series": 3, "repeticiones": "10-15" },
                { "nombre": "Día 3 (Legs): Sentadillas, Peso muerto rumano, Extensiones de cuádriceps", "series": 3, "repeticiones": "10-15" }
              ]
            },
            {
                "nombre": "PHAT (Power Hypertrophy Adaptive Training)",
                "descripcion": "Un programa que combina entrenamiento de fuerza y de hipertrofia.",
                "ejercicios": [
                    { "nombre": "Día 1 (Fuerza superior): Press de banca, remo con barra, press militar", "series": 3, "repeticiones": "3-5" },
                    { "nombre": "Día 2 (Fuerza inferior): Sentadillas, peso muerto, prensa", "series": 3, "repeticiones": "3-5" },
                    { "nombre": "Día 3 (Hipertrofia de espalda y hombros)", "series": 4, "repeticiones": "8-12" },
                    { "nombre": "Día 4 (Hipertrofia de pecho y brazos)", "series": 4, "repeticiones": "8-12" },
                    { "nombre": "Día 5 (Hipertrofia de piernas)", "series": 4, "repeticiones": "10-15" }
                ]
            },
            {
                "nombre": "Entrenamiento de volumen",
                "descripcion": "Aumenta el volumen de entrenamiento para maximizar la hipertrofia.",
                "ejercicios": [
                    { "nombre": "Sentadillas", "series": 5, "repeticiones": 10 },
                    { "nombre": "Press de banca", "series": 5, "repeticiones": 10 },
                    { "nombre": "Remo con barra", "series": 5, "repeticiones": 10 }
                ]
            },
            {
                "nombre": "Fuerza y tamaño",
                "descripcion": "Una rutina que combina rangos de repeticiones para ganar fuerza y tamaño.",
                "ejercicios": [
                    { "nombre": "Sentadillas", "series": "3x5, 1x10" },
                    { "nombre": "Press de banca", "series": "3x5, 1x10" },
                    { "nombre": "Peso muerto", "series": "1x5, 1x10" }
                ]
            },
            {
                "nombre": "Culturismo clásico",
                "descripcion": "Una rutina de culturismo tradicional para aislar y desarrollar cada grupo muscular.",
                "ejercicios": [
                    { "nombre": "Lunes (Pecho)", "ejercicios": "Press de banca, press inclinado, aperturas" },
                    { "nombre": "Martes (Espalda)", "ejercicios": "Dominadas, remo con barra, peso muerto" },
                    { "nombre": "Miércoles (Piernas)", "ejercicios": "Sentadillas, prensa, extensiones" },
                    { "nombre": "Jueves (Hombros)", "ejercicios": "Press militar, elevaciones laterales, pájaros" },
                    { "nombre": "Viernes (Brazos)", "ejercicios": "Curl de bíceps, press francés, martillo" }
                ]
            }
          ],
          "moderado": [
            {
                "nombre": "Entrenamiento de alta frecuencia",
                "descripcion": "Entrena cada grupo muscular varias veces por semana para maximizar la síntesis de proteínas.",
                "ejercicios": [
                    { "nombre": "Full body 3 veces por semana", "ejercicios": "Sentadillas, press de banca, remo con barra" }
                ]
            },
            {
                "nombre": "Periodización ondulante diaria (DUP)",
                "descripcion": "Varía la intensidad y el volumen de entrenamiento cada día.",
                "ejercicios": [
                    { "nombre": "Día 1: Sentadillas (fuerza), Press de banca (hipertrofia), Peso muerto (potencia)" },
                    { "nombre": "Día 2: Sentadillas (hipertrofia), Press de banca (potencia), Peso muerto (fuerza)" },
                    { "nombre": "Día 3: Sentadillas (potencia), Press de banca (fuerza), Peso muerto (hipertrofia)" }
                ]
            },
            {
                "nombre": "Entrenamiento de especialización",
                "descripcion": "Enfócate en un grupo muscular rezagado para mejorarlo.",
                "ejercicios": [
                    { "nombre": "Especialización de brazos: Entrena brazos 3 veces por semana" }
                ]
            },
            {
                "nombre": "Contraste francés",
                "descripcion": "Combina un ejercicio de fuerza con uno de potencia para mejorar la explosividad.",
                "ejercicios": [
                    { "nombre": "Sentadillas pesadas + Saltos al cajón" },
                    { "nombre": "Press de banca pesado + Flexiones pliométricas" }
                ]
            },
            {
                "nombre": "Entrenamiento isométrico",
                "descripcion": "Utiliza contracciones isométricas para aumentar la fuerza y el tiempo bajo tensión.",
                "ejercicios": [
                    { "nombre": "Plancha con peso", "series": 4, "duracion": "1 minuto" },
                    { "nombre": "Sentadilla isométrica en la pared", "series": 4, "duracion": "1 minuto" }
                ]
            }
          ],
          "avanzado": [
            {
              "nombre": "Volumen alemán (German Volume Training)",
              "descripcion": "Una rutina de alto volumen para avanzados que buscan romper estancamientos.",
              "age_range": [18, 40],
              "caloric_status": "surplus",
              "ejercicios": [
                { "nombre": "Sentadillas", "series": 10, "repeticiones": 10, "video_url": "https://www.youtube.com/watch?v=l7_B-1-q2wE" },
                { "nombre": "Press de banca", "series": 10, "repeticiones": 10, "video_url": "https://www.youtube.com/watch?v=wZc9_KjYc2w" }
              ]
            },
            {
                "nombre": "Smolov Jr. para banca",
                "descripcion": "Un programa de 3 semanas de alta frecuencia y volumen para aumentar la fuerza en el press de banca.",
                "ejercicios": [
                    { "nombre": "Lunes: 6x6 al 70%", "Martes: 7x5 al 75%", "Miércoles: 8x4 al 80%", "Jueves: 10x3 al 85%" }
                ]
            },
            {
                "nombre": "Entrenamiento de oclusión (BFR)",
                "descripcion": "Restringe el flujo sanguíneo a los músculos para estimular la hipertrofia con cargas ligeras.",
                "ejercicios": [
                    { "nombre": "Curl de bíceps con BFR", "series": 4, "repeticiones": "30, 15, 15, 15" },
                    { "nombre": "Extensiones de tríceps con BFR", "series": 4, "repeticiones": "30, 15, 15, 15" }
                ]
            },
            {
                "nombre": "Cadenas y bandas",
                "descripcion": "Añade cadenas y bandas a los ejercicios para variar la resistencia.",
                "ejercicios": [
                    { "nombre": "Sentadillas con cadenas", "series": 5, "repeticiones": 5 },
                    { "nombre": "Press de banca con bandas", "series": 5, "repeticiones": 5 }
                ]
            },
            {
                "nombre": "Entrenamiento excéntrico",
                "descripcion": "Enfócate en la fase excéntrica del movimiento para aumentar la fuerza y la hipertrofia.",
                "ejercicios": [
                    { "nombre": "Dominadas excéntricas", "series": 5, "repeticiones": 5 },
                    { "nombre": "Press de banca excéntrico", "series": 5, "repeticiones": 5 }
                ]
            }
        ]
    },
    "mujer": {
        "principiante": [
            {
              "nombre": "Tren inferior para principiantes",
              "descripcion": "Enfocada en glúteos y piernas para mujeres que comienzan.",
              "age_range": [18, 50],
              "caloric_status": "surplus",
              "ejercicios": [
                { "nombre": "Sentadillas", "series": 3, "repeticiones": "12-15", "video_url": "https://www.youtube.com/watch?v=l7_B-1-q2wE" },
                { "nombre": "Puente de glúteos", "series": 3, "repeticiones": 15, "video_url": "https://www.youtube.com/watch?v=h-12y3a-c3s" },
                { "nombre": "Zancadas", "series": 3, "repeticiones": "12 por pierna", "video_url": "https://www.youtube.com/watch?v=QO_u-yG18-c" }
              ]
            },
            {
                "nombre": "Full body para mujeres",
                "descripcion": "Una rutina de cuerpo completo para mujeres que buscan ganar masa muscular de forma equilibrada.",
                "ejercicios": [
                    { "nombre": "Sentadillas", "series": 3, "repeticiones": 12 },
                    { "nombre": "Flexiones de rodillas", "series": 3, "repeticiones": 10 },
                    { "nombre": "Remo con mancuernas", "series": 3, "repeticiones": 12 },
                    { "nombre": "Press de hombros", "series": 3, "repeticiones": 10 }
                ]
            },
            {
                "nombre": "Enfoque en glúteos y abdomen",
                "descripcion": "Una rutina para fortalecer y tonificar los glúteos y el abdomen.",
                "ejercicios": [
                    { "nombre": "Hip thrust", "series": 4, "repeticiones": 15 },
                    { "nombre": "Patada de glúteo", "series": 3, "repeticiones": "20 por pierna" },
                    { "nombre": "Plancha", "series": 3, "duracion": "1 minuto" },
                    { "nombre": "Elevaciones de piernas", "series": 3, "repeticiones": 20 }
                ]
            },
            {
                "nombre": "Entrenamiento con bandas de resistencia",
                "descripcion": "Una rutina que utiliza bandas de resistencia para tonificar y fortalecer.",
                "ejercicios": [
                    { "nombre": "Sentadillas con banda", "series": 3, "repeticiones": 20 },
                    { "nombre": "Puente de glúteos con banda", "series": 3, "repeticiones": 20 },
                    { "nombre": "Caminata lateral con banda", "series": 3, "repeticiones": "15 por lado" }
                ]
            },
            {
                "nombre": "Yoga para la fuerza",
                "descripcion": "Una práctica de yoga para construir fuerza y flexibilidad.",
                "ejercicios": [
                    { "nombre": "Postura del guerrero I, II y III", "duracion": "30 segundos por postura y lado" },
                    { "nombre": "Chaturanga Dandasana", "repeticiones": 10 },
                    { "nombre": "Postura del barco", "duracion": "30 segundos" }
                ]
            }
          ],
          "intermedio": [
            {
              "nombre": "Cuerpo completo con enfoque en glúteos",
              "descripcion": "Para mujeres con experiencia que buscan un desarrollo armónico.",
              "age_range": [18, 45],
              "caloric_status": "surplus",
              "ejercicios": [
                { "nombre": "Hip thrust", "series": 4, "repeticiones": 12, "video_url": "https://www.youtube.com/watch?v=b-H8h-T_F3s" },
                { "nombre": "Sentadilla búlgara", "series": 3, "repeticiones": "12 por pierna", "video_url": "https://www.youtube.com/watch?v=J-h-Yj-w-gA" },
                { "nombre": "Press de hombros", "series": 3, "repeticiones": 12, "video_url": "https://www.youtube.com/watch?v=6-zYDwT-I8s" }
              ]
            },
            {
                "nombre": "Torso/Pierna para mujeres",
                "descripcion": "Una rutina dividida de 4 días para un mayor volumen de entrenamiento.",
                "ejercicios": [
                    { "nombre": "Día 1 (Torso): Press de banca, remo con mancuernas, elevaciones laterales", "series": 3, "repeticiones": "10-15" },
                    { "nombre": "Día 2 (Pierna): Sentadillas, peso muerto rumano, hip thrust", "series": 4, "repeticiones": "10-15" },
                    { "nombre": "Día 3 (Torso): Press militar, dominadas asistidas, curl de bíceps", "series": 3, "repeticiones": "10-15" },
                    { "nombre": "Día 4 (Pierna): Prensa, zancadas, patada de glúteo", "series": 4, "repeticiones": "12-20" }
                ]
            },
            {
                "nombre": "Entrenamiento de hipertrofia",
                "descripcion": "Una rutina clásica de hipertrofia para maximizar el crecimiento muscular.",
                "ejercicios": [
                    { "nombre": "Sentadillas", "series": 4, "repeticiones": "8-12" },
                    { "nombre": "Press de banca", "series": 4, "repeticiones": "8-12" },
                    { "nombre": "Remo con barra", "series": 4, "repeticiones": "8-12" }
                ]
            },
            {
                "nombre": "Fuerza y acondicionamiento",
                "descripcion": "Combina ejercicios de fuerza con acondicionamiento metabólico.",
                "ejercicios": [
                    { "nombre": "Peso muerto", "series": 3, "repeticiones": 5 },
                    { "nombre": "Columpios con pesa rusa", "series": 5, "repeticiones": 20 },
                    { "nombre": "Empuje de trineo", "series": 4, "distancia": "20 metros" }
                ]
            },
            {
                "nombre": "Pilates avanzado",
                "descripcion": "Una clase de Pilates para fortalecer el core y mejorar la postura.",
                "ejercicios": [
                    { "nombre": "The Hundred", "repeticiones": 100 },
                    { "nombre": "Roll Up", "repeticiones": 10 },
                    { "nombre": "Leg Circles", "repeticiones": "10 por pierna y dirección" }
                ]
            }
          ],
          "moderado": [
            {
                "nombre": "Push/Pull/Legs (PPL) para mujeres",
                "descripcion": "Una rutina dividida de 3 días con un enfoque en la estética femenina.",
                "ejercicios": [
                    { "nombre": "Día 1 (Push): Press de banca inclinado, press de hombros, extensiones de tríceps", "series": 4, "repeticiones": "10-15" },
                    { "nombre": "Día 2 (Pull): Dominadas asistidas, remo con polea, face pulls", "series": 4, "repeticiones": "12-15" },
                    { "nombre": "Día 3 (Legs): Sentadillas, hip thrust, peso muerto rumano", "series": 5, "repeticiones": "10-15" }
                ]
            },
            {
                "nombre": "Entrenamiento de cuerpo completo de alta intensidad",
                "descripcion": "Un entrenamiento de cuerpo completo para quemar grasa y desarrollar músculo.",
                "ejercicios": [
                    { "nombre": "Sentadillas con salto", "series": 4, "repeticiones": 20 },
                    { "nombre": "Flexiones", "series": 4, "repeticiones": 15 },
                    { "nombre": "Zancadas con salto", "series": 4, "repeticiones": "15 por pierna" },
                    { "nombre": "Plancha con elevación de brazo", "series": 4, "repeticiones": "12 por brazo" }
                ]
            },
            {
                "nombre": "Entrenamiento de glúteos avanzado",
                "descripcion": "Una rutina avanzada para maximizar el desarrollo de los glúteos.",
                "ejercicios": [
                    { "nombre": "Hip thrust con barra y pausa", "series": 4, "repeticiones": 12 },
                    { "nombre": "Sentadilla búlgara con mancuernas", "series": 4, "repeticiones": "12 por pierna" },
                    { "nombre": "Abducción de cadera en polea", "series": 4, "repeticiones": 15 }
                ]
            },
            {
                "nombre": "Fuerza y yoga",
                "descripcion": "Combina entrenamiento de fuerza con posturas de yoga para un equilibrio perfecto.",
                "ejercicios": [
                    { "nombre": "Sentadillas pesadas", "series": 3, "repeticiones": 5 },
                    { "nombre": "Postura del pino asistida", "duracion": "30 segundos" },
                    { "nombre": "Peso muerto", "series": 3, "repeticiones": 5 },
                    { "nombre": "Postura del cuervo", "duracion": "30 segundos" }
                ]
            },
            {
                "nombre": "Barre",
                "descripcion": "Un entrenamiento inspirado en el ballet para tonificar y alargar los músculos.",
                "ejercicios": [
                    { "nombre": "Pliés", "series": 3, "repeticiones": 20 },
                    { "nombre": "Relevés", "series": 3, "repeticiones": 20 },
                    { "nombre": "Attitudes", "series": 3, "repeticiones": "15 por pierna" }
                ]
            }
          ],
          "avanzado": [
            {
              "nombre": "Rutina de fuerza y potencia",
              "descripcion": "Para mujeres avanzadas que quieren mejorar su rendimiento atlético.",
              "age_range": [18, 40],
              "caloric_status": "surplus",
              "ejercicios": [
                { "nombre": "Clean and jerk", "series": 5, "repeticiones": 5, "video_url": "https://www.youtube.com/watch?v=v_Lgso32yF0" },
                { "nombre": "Snatch", "series": 5, "repeticiones": 5, "video_url": "https://www.youtube.com/watch?v=9xQp2sldyts" }
              ]
            },
            {
                "nombre": "Periodización ondulante para mujeres",
                "descripcion": "Varía la intensidad y el volumen para optimizar la recuperación y el crecimiento.",
                "ejercicios": [
                    { "nombre": "Día 1 (Fuerza): Sentadillas, press de banca, peso muerto", "series": 3, "repeticiones": "3-5" },
                    { "nombre": "Día 2 (Hipertrofia): Hip thrust, prensa, extensiones de cuádriceps", "series": 4, "repeticiones": "10-15" },
                    { "nombre": "Día 3 (Potencia): Saltos al cajón, lanzamientos de balón, columpios con pesa rusa", "series": 5, "repeticiones": 8 }
                ]
            },
            {
                "nombre": "Gimnasia avanzada",
                "descripcion": "Ejercicios de gimnasia para un control corporal y una fuerza impresionantes.",
                "ejercicios": [
                    { "nombre": "Muscle-ups en anillas", "series": 5, "repeticiones": "Tantas como sea posible" },
                    { "nombre": "Handstand push-ups", "series": 5, "repeticiones": "Tantas como sea posible" },
                    { "nombre": "Front lever", "series": 5, "duracion": "15 segundos" }
                ]
            },
            {
                "nombre": "Culturismo competitivo",
                "descripcion": "Una rutina de alta especificidad para mujeres que compiten o aspiran a competir.",
                "ejercicios": [
                    { "nombre": "Entrenamiento de espalda y hombros para la forma en V", "ejercicios": "Dominadas, remo con barra, press militar, elevaciones laterales" },
                    { "nombre": "Entrenamiento de glúteos y femorales para la separación muscular", "ejercicios": "Peso muerto rumano, curl femoral, hip thrust" }
                ]
            },
            {
                "nombre": "Entrenamiento de strongwoman",
                "descripcion": "Ejercicios de strongman adaptados para mujeres.",
                "ejercicios": [
                    { "nombre": "Paseo del granjero", "series": 4, "distancia": "20 metros" },
                    { "nombre": "Piedras de Atlas (ligeras)", "series": 4, "repeticiones": 5 },
                    { "nombre": "Volteo de neumáticos (ligeros)", "series": 4, "repeticiones": 8 }
                ]
            }
        ]
    }
  },
  "resistencia": {
    "todos": {
        "principiante": [
            {
                "nombre": "Cardio para principiantes",
                "descripcion": "Una rutina para quienes se inician en el ejercicio cardiovascular.",
                "age_range": [18, 65],
                "caloric_status": "maintenance",
                "ejercicios": [
                    { "nombre": "Caminata rápida", "duracion": "30 minutos" },
                    { "nombre": "Bicicleta estática a ritmo suave", "duracion": "25 minutos" }
                ]
            },
            {
                "nombre": "Intervalos de baja intensidad",
                "descripcion": "Introduce los intervalos de forma suave para mejorar la resistencia.",
                "ejercicios": [
                    { "nombre": "Caminadora: 5 min calentamiento, 5x(1 min trote, 2 min caminata), 5 min enfriamiento" }
                ]
            },
            {
                "nombre": "Elíptica de estado estacionario",
                "descripcion": "Un entrenamiento de bajo impacto para mejorar la capacidad aeróbica.",
                "ejercicios": [
                    { "nombre": "Elíptica a ritmo constante", "duracion": "30 minutos" }
                ]
            },
            {
                "nombre": "Natación para principiantes",
                "descripcion": "Un excelente ejercicio de cuerpo completo y bajo impacto.",
                "ejercicios": [
                    { "nombre": "Nado continuo (crol o braza)", "duracion": "20 minutos" }
                ]
            },
            {
                "nombre": "Circuito de cardio ligero",
                "descripcion": "Un circuito de ejercicios cardiovasculares de baja intensidad.",
                "ejercicios": [
                    { "nombre": "Saltos de tijera", "duracion": "30 segundos" },
                    { "nombre": "Rodillas altas", "duracion": "30 segundos" },
                    { "nombre": "Talones al glúteo", "duracion": "30 segundos" },
                    { "nombre": "Descanso", "duracion": "30 segundos" },
                    { "nombre": "Repetir ciclo", "repeticiones": 5 }
                ]
            }
        ],
        "intermedio": [
            {
                "nombre": "Cardio de estado estacionario",
                "descripcion": "Mejora la resistencia cardiovascular con un ritmo constante.",
                "age_range": [18, 50],
                "caloric_status": "maintenance",
                "ejercicios": [
                    { "nombre": "Correr a ritmo moderado", "duracion": "45-60 minutos" },
                    { "nombre": "Ciclismo a ritmo moderado", "duracion": "60-90 minutos" }
                ]
            },
            {
                "nombre": "Entrenamiento de tempo",
                "descripcion": "Corre a un ritmo cómodamente duro para mejorar tu umbral de lactato.",
                "ejercicios": [
                    { "nombre": "10 min calentamiento, 20 min a ritmo de tempo, 10 min enfriamiento" }
                ]
            },
            {
                "nombre": "Fartlek",
                "descripcion": "Juega con la velocidad durante tu carrera para un entrenamiento más dinámico.",
                "ejercicios": [
                    { "nombre": "Carrera de 45 minutos con cambios de ritmo aleatorios" }
                ]
            },
            {
                "nombre": "HIIT en remo",
                "descripcion": "Un entrenamiento de alta intensidad en la máquina de remo.",
                "ejercicios": [
                    { "nombre": "5 min calentamiento, 10x(1 min rápido, 1 min lento), 5 min enfriamiento" }
                ]
            },
            {
                "nombre": "Triatlón indoor",
                "descripcion": "Combina tres disciplinas de cardio para un entrenamiento completo.",
                "ejercicios": [
                    { "nombre": "20 minutos de bicicleta estática" },
                    { "nombre": "20 minutos de elíptica" },
                    { "nombre": "20 minutos de caminadora" }
                ]
            }
        ],
        "moderado": [
            {
                "nombre": "Intervalos de VO2 max",
                "descripcion": "Entrenamiento de alta intensidad para mejorar tu consumo máximo de oxígeno.",
                "ejercicios": [
                    { "nombre": "5 min calentamiento, 6x(3 min rápido, 3 min lento), 5 min enfriamiento" }
                ]
            },
            {
                "nombre": "Carrera larga",
                "descripcion": "Aumenta tu resistencia con una carrera de larga distancia a ritmo suave.",
                "ejercicios": [
                    { "nombre": "Correr 10-15 km a ritmo conversacional" }
                ]
            },
            {
                "nombre": "Entrenamiento en cuestas",
                "descripcion": "Mejora la fuerza y la potencia de tus piernas.",
                "ejercicios": [
                    { "nombre": "10x sprints en cuesta de 100 metros" }
                ]
            },
            {
                "nombre": "Natación de larga distancia",
                "descripcion": "Mejora tu resistencia en el agua.",
                "ejercicios": [
                    { "nombre": "Nadar 1500 metros sin parar" }
                ]
            },
            {
                "nombre": "Ciclismo de montaña",
                "descripcion": "Un entrenamiento desafiante que combina resistencia y habilidad.",
                "ejercicios": [
                    { "nombre": "Ruta de 2 horas en terreno variado" }
                ]
            }
        ],
        "avanzado": [
            {
                "nombre": "Entrenamiento de intervalos largos",
                "descripcion": "Mejora el umbral de lactato y la resistencia.",
                "age_range": [18, 40],
                "caloric_status": "maintenance",
                "ejercicios": [
                    { "nombre": "Intervalos de carrera: 4x1000m", "descanso": "3 minutos entre series" },
                    { "nombre": "Intervalos de ciclismo: 3x10 minutos a ritmo de umbral", "descanso": "5 minutos entre series" }
                ]
            },
            {
                "nombre": "Maratón de remo",
                "descripcion": "Un desafío de resistencia definitivo en la máquina de remo.",
                "ejercicios": [
                    { "nombre": "Remar 42.195 metros por tiempo" }
                ]
            },
            {
                "nombre": "Ultra maratón de trail",
                "descripcion": "Corre una distancia superior a la de un maratón en terreno montañoso.",
                "ejercicios": [
                    { "nombre": "Correr más de 50 km en la montaña" }
                ]
            },
            {
                "nombre": "Ironman indoor",
                "descripcion": "Simula las distancias de un Ironman en el gimnasio.",
                "ejercicios": [
                    { "nombre": "3.8 km de natación en piscina" },
                    { "nombre": "180 km de ciclismo en bicicleta estática" },
                    { "nombre": "42.2 km de carrera en cinta" }
                ]
            },
            {
                "nombre": "Entrenamiento de hipoxia",
                "descripcion": "Entrena en altitud o con una máscara de entrenamiento para simular condiciones de poco oxígeno.",
                "ejercicios": [
                    { "nombre": "Entrenamiento en altitud simulada" }
                ]
            }
        ]
    }
  }
};
