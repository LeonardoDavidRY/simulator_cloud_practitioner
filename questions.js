// Banco de preguntas AWS Certified Cloud Practitioner (CLF-C02)
window.QUESTION_BANK = [
  {
    "id": 1,
    "question": "Una empresa necesita generar informes para inteligencia empresarial y análisis operativo a partir de petabytes de datos estructurados y semiestructurados. Estos informes se elaboran mediante consultas SQL estándar sobre datos almacenados en un lago de datos (data lake) en Amazon S3. ¿Qué servicio de AWS permite analizar estos datos?",
    "options": [
      "Amazon Neptune",
      "Amazon RDS",
      "Amazon Redshift",
      "Amazon DynamoDB"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Redshift es un servicio de almacenamiento de datos (Data Warehouse) completamente administrado por AWS, diseñado para realizar análisis de grandes volúmenes de información mediante consultas SQL."
  },
  {
    "id": 2,
    "question": "¿Cuál es un beneficio de migrar a la nube de AWS en lo que respecta a la mejora del tiempo de llegada al mercado?",
    "options": [
      "Mayor agilidad empresarial",
      "Mejores capacidades de copia de seguridad",
      "Menor velocidad de implementación",
      "Mayor seguridad de las aplicaciones"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Increased business agility (Mayor agilidad empresarial) es uno de los principales beneficios de migrar a AWS Cloud. Permite desarrollar, probar y desplegar aplicaciones más rápidamente, reduciendo el Time to Market."
  },
  {
    "id": 3,
    "question": "¿Qué servicio de AWS ofrece la forma más rentable de almacenar imágenes estáticas?",
    "options": [
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon Elastic Block Store (Amazon EBS)",
      "Amazon DynamoDB",
      "Amazon S3"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon S3 (Simple Storage Service) es un servicio de almacenamiento de objetos diseñado para guardar grandes cantidades de información de manera escalable, segura y rentable, ideal para imágenes estáticas, documentos y videos."
  },
  {
    "id": 4,
    "question": "Una empresa va a trasladar su oficina y debe establecer una conexión cifrada con AWS. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Direct Connect",
      "Amazon Route 53",
      "AWS VPN",
      "Amazon Connect"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS VPN (Virtual Private Network) permite establecer una conexión segura y cifrada (mediante protocolos como IPsec) entre la red de una empresa y AWS a través de Internet."
  },
  {
    "id": 5,
    "question": "Un sistema se recupera automáticamente de un fallo cuando una empresa despliega su carga de trabajo en la plataforma de servicios en la nube de AWS. ¿Qué pilar del AWS Well-Architected Framework ilustra esta situación?",
    "options": [
      "Optimización de costes",
      "Eficiencia del rendimiento",
      "Excelencia operativa",
      "Fiabilidad"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "El pilar Fiabilidad (Reliability) del AWS Well-Architected Framework se enfoca en garantizar que las aplicaciones y cargas de trabajo funcionen correctamente, se mantengan disponibles y puedan recuperarse automáticamente ante fallos."
  },
  {
    "id": 6,
    "question": "¿Qué beneficio de AWS permite a los usuarios implementar una infraestructura en la nube que consta de múltiples regiones geográficas conectadas mediante una red con baja latencia, alto rendimiento y redundancia?",
    "options": [
      "Seguridad",
      "Economías de escala",
      "Alcance global",
      "Elasticidad"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Alcance global (Global reach) es uno de los beneficios de AWS Cloud que permite desplegar infraestructura en diferentes ubicaciones geográficas alrededor del mundo mediante su infraestructura global."
  },
  {
    "id": 7,
    "question": "Un usuario necesita realizar una copia de seguridad puntual de un volumen de Amazon Elastic Block Store (Amazon EBS) que está asociado a una instancia de Amazon EC2. ¿Cuál es la forma operativamente más eficiente de realizar esta copia de seguridad?",
    "options": [
      "Copiar el volumen EBS a un servidor que se ejecute fuera de AWS y que esté conectado mediante AWS Direct Connect.",
      "Crear un script personalizado para copiar el contenido del volumen EBS a Amazon S3.",
      "Asociar otro volumen EBS a la instancia EC2 y copiar el contenido.",
      "Crear una instantánea (snapshot) de EBS del volumen."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon EBS Snapshots permite crear copias de seguridad puntuales (point-in-time backup) de los volúmenes EBS de manera sencilla, eficiente y administrada por AWS."
  },
  {
    "id": 8,
    "question": "¿Qué servicio puede utilizar un cliente para configurar una cuenta de gestión de pagos con el fin de ver informes de facturación consolidados?",
    "options": [
      "Amazon QuickSight",
      "AWS Organizations",
      "Amazon Macie",
      "AWS Budgets"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Organizations permite administrar múltiples cuentas de AWS desde una cuenta central (Management Account) que funciona como cuenta pagadora y ofrece facturación consolidada (Consolidated Billing)."
  },
  {
    "id": 9,
    "question": "Una empresa planea migrar a la nube de AWS. La empresa desea utilizar el AWS Cloud Adoption Framework (AWS CAF) para definir y realizar un seguimiento de los resultados empresariales como parte de su proceso de transformación hacia la nube. ¿Qué capacidad de la perspectiva de gobernanza de AWS CAF cumple con estos requisitos?",
    "options": [
      "Gestión de la cartera de aplicaciones",
      "Gestión de riesgos",
      "Gestión de beneficios",
      "Gestión financiera en la nube"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Gestión de beneficios (Benefits Management) es una capacidad de la perspectiva de Gobernanza de AWS CAF cuyo objetivo es identificar, definir, medir y hacer seguimiento de los beneficios empresariales esperados de la transformación hacia la nube."
  },
  {
    "id": 10,
    "question": "Una empresa desea crear una aplicación de análisis de datos que utilice Amazon Redshift. La empresa necesita una estimación de costos para su futuro uso de Amazon Redshift. ¿Qué herramienta de AWS proporcionará una estimación de costos de alto nivel?",
    "options": [
      "AWS Budgets",
      "AWS Pricing Calculator",
      "AWS Cost Explorer",
      "Savings Plan"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Pricing Calculator es una herramienta gratuita que permite estimar los costos de los servicios de AWS antes de implementarlos."
  },
  {
    "id": 11,
    "question": "Una empresa cuenta con una aplicación sin estado (stateless) que puede gestionar interrupciones. La aplicación debe estar disponible las 24 horas del día. El tráfico aumenta considerablemente durante el horario laboral. ¿Qué tipos de instancias resultan más rentables para cubrir tanto el tráfico base como el tráfico pico, cumpliendo con estos requisitos?",
    "options": [
      "Instancias reservadas tanto para el tráfico base como para el tráfico pico",
      "Instancias bajo demanda para el tráfico base e instancias bajo demanda con escalado automático para el tráfico pico",
      "Instancias bajo demanda para el tráfico base e instancias de spot (Spot Instances) para el tráfico pico, utilizando un Amazon EC2 Fleet",
      "Instancias reservadas para el tráfico base e instancias de spot (Spot Instances) para el tráfico pico, utilizando un Amazon EC2 Fleet"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "La estrategia más económica combina Reserved Instances para la carga constante 24/7 (tráfico base) y Spot Instances para los períodos de mayor demanda (tráfico pico), aprovechando que la aplicación es stateless y tolera interrupciones."
  },
  {
    "id": 12,
    "question": "¿Cuál de las siguientes opciones ayudará a un usuario a determinar si necesita solicitar un aumento en el límite de servicio de una VPC?",
    "options": [
      "AWS Service Catalog",
      "AWS Health Dashboard",
      "AWS Trusted Advisor",
      "AWS Cost and Usage Report"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Trusted Advisor analiza el entorno de AWS y proporciona recomendaciones para optimizar recursos, reducir costos, mejorar la seguridad y comprobar los límites (cuotas) de servicio."
  },
  {
    "id": 13,
    "question": "Una empresa desea asegurarse de que dos instancias de Amazon EC2 se encuentren en centros de datos distintos, con una latencia de comunicación mínima entre dichos centros de datos. ¿Cómo puede la empresa cumplir con este requisito?",
    "options": [
      "Ubicar las instancias EC2 en dos regiones de AWS diferentes, conectadas mediante una conexión de emparejamiento de VPC (VPC peering).",
      "Ubicar las instancias EC2 en dos zonas de disponibilidad (Availability Zones) distintas dentro de la misma región de AWS.",
      "Ubicar una instancia EC2 en las instalaciones locales (on-premises) y la otra en una región de AWS; luego, conectarlas mediante una conexión VPN de AWS.",
      "Ubicar ambas instancias EC2 en un grupo de colocación (placement group) para obtener un ancho de banda dedicado."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Availability Zones (AZ) son ubicaciones físicas independientes dentro de una misma región de AWS, con centros de datos separados y conectados entre sí con muy baja latencia."
  },
  {
    "id": 14,
    "question": "Según el modelo de responsabilidad compartida de AWS, ¿qué tareas relacionadas con la seguridad son responsabilidad del cliente?",
    "options": [
      "Cifrado de datos en el lado del cliente",
      "Seguridad del hardware dentro de las regiones de AWS",
      "Seguridad de la red de infraestructura global de AWS",
      "Integridad de los datos del cliente",
      "Seguridad de las ubicaciones periféricas (edge locations)"
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "Según el Modelo de Responsabilidad Compartida, el cliente es responsable de la seguridad EN la nube, lo que incluye el cifrado de datos en el lado del cliente y la integridad de sus propios datos."
  },
  {
    "id": 15,
    "question": "Según el modelo de responsabilidad compartida de AWS, ¿qué tarea es responsabilidad de AWS para las cargas de trabajo que se ejecutan en Amazon EC2?",
    "options": [
      "Actualizar el sistema operativo",
      "Actualizar el hardware físico",
      "Actualizar los datos del usuario",
      "Actualizar el motor de base de datos"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS es responsable de la seguridad DE la nube (Security OF the Cloud), lo que incluye el mantenimiento y actualización del hardware físico subyacente."
  },
  {
    "id": 16,
    "question": "¿Cuál es un ejemplo de alta disponibilidad en la nube de AWS?",
    "options": [
      "Garantizar que una aplicación permanezca accesible, incluso si falla un recurso",
      "Implementar en cualquier parte del mundo mediante el uso de regiones de AWS",
      "Poner cualquier servicio de AWS a disposición para su uso mediante el pago bajo demanda",
      "Consultar al soporte técnico de AWS en cualquier momento del día"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "La Alta Disponibilidad (High Availability) consiste en diseñar sistemas para que continúen funcionando y estén accesibles incluso cuando ocurre un fallo en alguno de sus componentes."
  },
  {
    "id": 17,
    "question": "Una empresa necesita realizar consultas, así como buscar y analizar datos de registro (logs) de forma interactiva. ¿Qué servicio o funcionalidad de AWS cumple con este requisito?",
    "options": [
      "Amazon EventBridge",
      "Detección de anomalías de Amazon CloudWatch",
      "Amazon CloudWatch Logs Insights",
      "Flujos (streams) de Amazon CloudWatch Logs"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon CloudWatch Logs Insights permite consultar, buscar y analizar interactivamente los registros (logs) almacenados en CloudWatch."
  },
  {
    "id": 18,
    "question": "Una empresa va a lanzar una nueva aplicación en la nube de AWS. La aplicación se ejecutará en una instancia de Amazon EC2. A medida que aumente la carga de trabajo, será necesario contar con más instancias EC2. ¿Qué servicio o herramienta de AWS puede utilizar la empresa para poner en marcha el número de instancias EC2 necesarias para gestionar la carga de trabajo?",
    "options": [
      "Elastic Load Balancing (ELB)",
      "AWS Systems Manager",
      "AWS App2Container (A2C)",
      "Amazon EC2 Auto Scaling"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon EC2 Auto Scaling permite aumentar o disminuir automáticamente la cantidad de instancias EC2 según las necesidades de carga de trabajo de la aplicación."
  },
  {
    "id": 19,
    "question": "¿Cuál de las siguientes opciones es un beneficio de utilizar un servicio administrado de AWS?",
    "options": [
      "La eliminación de la necesidad de contar con una estrategia de respaldo",
      "Un aumento en los costos fijos, los cuales pueden ser previstos por un equipo financiero",
      "Una reducción de la carga operativa para el personal de TI de una empresa",
      "La eliminación de la necesidad de cumplir con normas de conformidad (compliance)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Los servicios administrados de AWS permiten que AWS se encargue de gran parte de la administración y mantenimiento de la infraestructura, reduciendo la carga operativa del equipo de TI."
  },
  {
    "id": 20,
    "question": "¿Qué servicio de computación de AWS es sin servidor (serverless)?",
    "options": [
      "AWS Lambda",
      "Amazon RDS",
      "Amazon Elastic Container Service (Amazon ECS)",
      "Amazon EC2"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Lambda es un servicio de computación serverless (sin servidor) que permite ejecutar código sin tener que aprovisionar, administrar o mantener servidores."
  },
  {
    "id": 21,
    "question": "¿Qué servicio de base de datos de AWS ofrece almacenamiento de datos en memoria?",
    "options": [
      "Amazon DynamoDB",
      "Amazon Timestream",
      "Amazon RDS",
      "Amazon ElastiCache"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon ElastiCache es un servicio administrado que proporciona almacenamiento de datos en memoria (RAM), permitiendo acceder a la información con una latencia muy baja."
  },
  {
    "id": 22,
    "question": "Una empresa está desarrollando una aplicación que requiere la capacidad de enviar, almacenar y recibir mensajes entre los componentes de dicha aplicación. La empresa tiene, además, el requisito de procesar los mensajes siguiendo un orden de «primero en entrar, primero en salir» (FIFO, por sus siglas en inglés). ¿Qué servicio de AWS debería utilizar la empresa?",
    "options": [
      "AWS Step Functions",
      "Amazon Simple Notification Service (Amazon SNS)",
      "Amazon Kinesis Data Streams",
      "Amazon Simple Queue Service (Amazon SQS)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon SQS es un servicio de colas de mensajería administrado que ofrece colas FIFO (First-In, First-Out) para procesar los mensajes exactamente en el mismo orden en que fueron enviados."
  },
  {
    "id": 23,
    "question": "¿Cuál es una responsabilidad de AWS bajo el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Configurar nuevos recursos dentro de una cuenta de AWS.",
      "Proteger la infraestructura física.",
      "Diseñar la aplicación de un cliente para la recuperación ante desastres.",
      "Actualizar los sistemas operativos invitados en las instancias de Amazon EC2 implementadas."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Según el Modelo de Responsabilidad Compartida, AWS es responsable de la seguridad DE la nube, lo que significa proteger y mantener toda la infraestructura física."
  },
  {
    "id": 24,
    "question": "¿Qué servicio de AWS puede ayudar a una empresa a detectar una interrupción en los servidores de su sitio web y redirigir a los usuarios a servidores alternativos?",
    "options": [
      "Amazon GuardDuty",
      "AWS Trusted Advisor",
      "Amazon Route 53",
      "Amazon CloudFront"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Route 53 es un servicio de DNS que permite realizar comprobaciones de estado (health checks) y dirigir o redirigir el tráfico hacia servidores alternativos en caso de interrupción."
  },
  {
    "id": 25,
    "question": "Un desarrollador necesita acceder a recursos de AWS desde la AWS CLI. ¿Qué funcionalidad de AWS Identity and Access Management (IAM) puede utilizar el desarrollador para la autenticación?",
    "options": [
      "Claves SSH",
      "Políticas de contraseñas de cuenta",
      "Claves de acceso de IAM",
      "Políticas de IAM"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las IAM Access Keys (compuestas por Access Key ID y Secret Access Key) permiten autenticarse y realizar solicitudes programáticas a AWS mediante AWS CLI, SDKs y APIs."
  },
  {
    "id": 26,
    "question": "Una empresa de venta minorista en línea experimenta picos de ventas estacionales varias veces al año, principalmente durante las festividades. La demanda es menor en otras épocas del año. A la empresa le resulta difícil predecir el aumento de la demanda de infraestructura para cada temporada. ¿Qué ventajas de migrar a la nube de AWS serían las más beneficiosas para la empresa?",
    "options": [
      "Presencia global",
      "Modelo de responsabilidad compartida de AWS",
      "Cuotas de servicio de AWS",
      "Precios de pago por uso",
      "Elasticidad"
    ],
    "correct": [
      3,
      4
    ],
    "multiple": true,
    "explanation": "El pago por uso (Pay-as-you-go) permite pagar solo por los recursos consumidos, y la Elasticidad permite aumentar o disminuir automáticamente la infraestructura según la demanda variable sin tener que predecirla con exactitud."
  },
  {
    "id": 27,
    "question": "Una empresa está desarrollando una aplicación web utilizando AWS. ¿Qué servicio de AWS ayudará a prevenir ataques DDoS a nivel de red contra la aplicación web?",
    "options": [
      "Amazon GuardDuty",
      "AWS Firewall Manager",
      "AWS WAF",
      "AWS Shield"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Shield es un servicio administrado de protección contra ataques de denegación de servicio distribuido (DDoS) para aplicaciones que se ejecutan en AWS."
  },
  {
    "id": 28,
    "question": "¿Qué principio de diseño arquitectónico se aplica al concepto de ajustar el tamaño (rightsizing) de la infraestructura en la nube de AWS?",
    "options": [
      "Escalar horizontalmente para aumentar la disponibilidad de la carga de trabajo.",
      "Realizar cambios frecuentes, pequeños y reversibles.",
      "Ejecutar operaciones como código.",
      "Optimizar los costos."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "El principio Optimizar los costos (Optimize for cost) consiste en utilizar los recursos de AWS de manera eficiente (rightsizing), evitando pagar por capacidad que realmente no se necesita."
  },
  {
    "id": 29,
    "question": "¿Qué servicio de AWS ofrece una forma sencilla de configurar un nuevo entorno de AWS con varias cuentas y administrarlo a gran escala?",
    "options": [
      "AWS Trusted Advisor",
      "AWS Resource Access Manager",
      "AWS Control Tower",
      "AWS Security Hub"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Control Tower permite configurar y administrar un entorno AWS de múltiples cuentas (multi-account environment) de manera sencilla, segura y centralizada."
  },
  {
    "id": 30,
    "question": "¿Cuáles de las siguientes opciones constituyen prácticas recomendadas de seguridad para el uso de AWS Identity and Access Management (IAM)?",
    "options": [
      "Rotar las credenciales periódicamente.",
      "Utilizar las credenciales del usuario raíz (root user) de la cuenta de AWS para realizar tareas de IAM.",
      "Habilitar la autenticación multifactor (MFA).",
      "Utilizar políticas integradas (inline policies) en lugar de políticas administradas por el cliente.",
      "No eliminar las credenciales, incluso si nunca se utilizan."
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "Las mejores prácticas de IAM incluyen rotar las credenciales periódicamente (contraseñas y access keys) y habilitar la autenticación multifactor (MFA) para añadir una capa adicional de seguridad."
  },
  {
    "id": 31,
    "question": "¿Cuáles son las características de los usuarios y grupos de AWS IAM?",
    "options": [
      "Un usuario puede ser miembro de varios grupos.",
      "Un usuario solo puede ser miembro de un único grupo a la vez.",
      "Todos los usuarios nuevos se añaden automáticamente a un grupo predeterminado.",
      "Los grupos pueden estar anidados y pueden contener otros grupos.",
      "Los grupos solo pueden contener usuarios y no pueden estar anidados."
    ],
    "correct": [
      0,
      4
    ],
    "multiple": true,
    "explanation": "En AWS IAM, un usuario puede pertenecer a múltiples grupos simultáneamente y heredar sus permisos, y los grupos solo pueden contener usuarios (no se permite el anidamiento de grupos)."
  },
  {
    "id": 32,
    "question": "Una empresa necesita ejecutar una aplicación en instancias de Amazon EC2. La carga de trabajo en ejecución no puede interrumpirse. La empresa requiere una opción de compra de instancias que no implique ningún compromiso. ¿Qué opción de compra de instancias cumple con estos requisitos de la manera más rentable?",
    "options": [
      "Instancias reservadas",
      "Instancias bajo demanda",
      "Instancias de spot",
      "Hosts dedicados"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Amazon EC2 On-Demand Instances (instancias bajo demanda) permiten ejecutar cargas de trabajo sin interrupciones pagando por el tiempo de uso y sin compromisos a largo plazo."
  },
  {
    "id": 33,
    "question": "¿Qué tareas son responsabilidad del cliente, según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Retirar dispositivos de almacenamiento obsoletos.",
      "Aplicar parches al hardware de red.",
      "Proteger físicamente el hardware del centro de datos.",
      "Configurar firewalls.",
      "Aplicar parches al sistema operativo invitado."
    ],
    "correct": [
      3,
      4
    ],
    "multiple": true,
    "explanation": "El cliente es responsable de configurar firewalls (Security Groups, Network ACLs) y de mantener actualizado/parcheado el sistema operativo invitado en sus instancias de Amazon EC2."
  },
  {
    "id": 34,
    "question": "Una empresa necesita acceso a ingenieros de soporte en la nube las 24 horas del día, los 7 días de la semana. ¿Cuál es el plan de soporte de AWS MENOS costoso que cumple con este requisito?",
    "options": [
      "AWS Basic Support",
      "AWS Enterprise Support",
      "AWS Unified Operations",
      "AWS Business Support+"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Business Support+ es el plan menos costoso que proporciona acceso a ingenieros de soporte técnico en la nube las 24 horas del día, los 7 días de la semana (24/7)."
  },
  {
    "id": 35,
    "question": "Una empresa cuenta con una aplicación web en Java. La compañía desea utilizar el despliegue automático para crear el entorno en AWS e implementar nuevas versiones de su aplicación. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Control Tower",
      "Amazon EC2",
      "AWS Elastic Beanstalk",
      "AWS Auto Scaling"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Elastic Beanstalk permite desplegar y administrar automáticamente aplicaciones web (como Java, Python, Node.js, PHP, .NET) sin tener que configurar manualmente toda la infraestructura."
  },
  {
    "id": 36,
    "question": "¿Qué beneficio ofrece Amazon Rekognition?",
    "options": [
      "La capacidad de detectar objetos que aparecen en imágenes",
      "La capacidad de cambiar automáticamente el tamaño de millones de imágenes",
      "La capacidad de presentar ofertas para realizar tareas de detección de objetos",
      "La capacidad de añadir marcas de agua a las imágenes"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon Rekognition es un servicio de Machine Learning y visión artificial (Computer Vision) para analizar imágenes y videos, como detectar objetos, personas, texto y escenas."
  },
  {
    "id": 37,
    "question": "¿Qué opción constituye una capacidad fundamental del AWS Cloud Adoption Framework (AWS CAF) para la perspectiva de operaciones?",
    "options": [
      "Gestión del rendimiento y la capacidad",
      "Gestión de productos",
      "Gestión de identidades y accesos",
      "Gestión de la cartera de aplicaciones"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "La Gestión del rendimiento y la capacidad es una capacidad clave dentro de la perspectiva de Operaciones del AWS Cloud Adoption Framework (AWS CAF)."
  },
  {
    "id": 38,
    "question": "Según el modelo de responsabilidad compartida de AWS, ¿cuáles de las siguientes tareas son responsabilidad de AWS?",
    "options": [
      "La seguridad física de las instalaciones de AWS.",
      "La definición de firewalls de red dentro de la VPC.",
      "El cifrado de los datos del cliente.",
      "La aplicación de parches a los sistemas operativos en Amazon EC2.",
      "La aplicación de parches y la actualización del hipervisor."
    ],
    "correct": [
      0,
      4
    ],
    "multiple": true,
    "explanation": "AWS es responsable de la seguridad física de sus centros de datos e instalaciones, así como de aplicar parches y actualizar la capa de virtualización (hipervisor)."
  },
  {
    "id": 39,
    "question": "Tras seleccionar una reserva de host dedicado (Dedicated Host) de Amazon EC2, ¿qué opción de precios ofrecería el mayor descuento?",
    "options": [
      "Sin pago por adelantado",
      "Pago por horas bajo demanda",
      "Pago parcial por adelantado",
      "Pago total por adelantado"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "La opción Pago total por adelantado (All Upfront) ofrece el mayor descuento porque el cliente realiza el pago completo al inicio del período de reserva."
  },
  {
    "id": 40,
    "question": "¿Qué servicio de AWS puede crear copias de recursos entre regiones de AWS?",
    "options": [
      "Amazon ElastiCache",
      "AWS Systems Manager",
      "AWS CloudTrail",
      "AWS CloudFormation"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS CloudFormation permite crear, replicar y administrar recursos de infraestructura en AWS entre distintas regiones mediante plantillas (templates) de Infraestructura como Código."
  },
  {
    "id": 41,
    "question": "Una empresa aloja una aplicación en una instancia de Amazon EC2. La instancia EC2 necesita acceder a varios recursos de AWS, incluidos Amazon S3 y Amazon DynamoDB. ¿Cuál es la solución operativamente más eficiente para delegar permisos?",
    "options": [
      "Crear un usuario de IAM y utilizar su clave de acceso y su clave de acceso secreta en la aplicación.",
      "Crear un rol de IAM con los permisos necesarios. Asignar el rol al usuario de IAM administrativo.",
      "Crear un rol de IAM con los permisos necesarios. Asignar el rol a la instancia EC2.",
      "Crear un usuario de IAM y utilizar su clave de acceso y su clave de acceso secreta para crear un perfil de CLI en la instancia EC2."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Crear un IAM Role con los permisos necesarios y asignarlo a la instancia EC2 permite acceder de forma segura a otros servicios de AWS usando credenciales temporales, sin almacenar claves permanentes."
  },
  {
    "id": 42,
    "question": "¿Qué servicio o herramienta de AWS puede utilizar una empresa para visualizar, comprender y gestionar el gasto y el uso de AWS a lo largo del tiempo?",
    "options": [
      "Amazon CloudWatch",
      "AWS Budgets",
      "AWS Trusted Advisor",
      "AWS Cost Explorer"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Cost Explorer permite visualizar gastos mediante gráficos, analizar costos históricos, comparar períodos, consultar tendencias de consumo y predecir gastos futuros."
  },
  {
    "id": 43,
    "question": "Una empresa no posee un centro de datos físico, pero necesita una solución de red que conecte los portátiles de sus empleados directamente a la nube de AWS. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Client VPN",
      "Amazon CloudFront",
      "AWS Outposts",
      "Amazon Connect"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Client VPN es un servicio VPN administrado que permite conectar de forma segura los dispositivos individuales de los empleados (como portátiles) directamente a los recursos de AWS."
  },
  {
    "id": 44,
    "question": "¿Cuáles de las siguientes son características de las regiones de AWS y las zonas de disponibilidad?",
    "options": [
      "Las regiones llevan los servicios de AWS a las instalaciones locales.",
      "Las regiones constan de varias zonas de disponibilidad.",
      "Una zona de disponibilidad contiene varias regiones.",
      "Las regiones se encuentran a una distancia de hasta 100 km (60 millas) entre sí.",
      "Las regiones están ubicadas alrededor del mundo."
    ],
    "correct": [
      1,
      4
    ],
    "multiple": true,
    "explanation": "Una AWS Region es una ubicación geográfica independiente distribuida alrededor del mundo que contiene varias Availability Zones (AZ) aisladas entre sí."
  },
  {
    "id": 45,
    "question": "Una empresa necesita auditar sus recursos de AWS. La empresa debe documentar cualquier cambio que se haya realizado en dichos recursos. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon Inspector",
      "AWS Config",
      "AWS Artifact",
      "Amazon CloudWatch"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Config permite evaluar, auditar y monitorear las configuraciones de los recursos de AWS, manteniendo un historial detallado de qué recurso fue modificado, cuándo y cómo cambió."
  },
  {
    "id": 46,
    "question": "¿Qué principios de diseño de la nube de AWS pueden ayudar a aumentar la fiabilidad?",
    "options": [
      "Recuperación automática ante fallos",
      "Uso de una arquitectura monolítica",
      "Medición de la eficiencia general",
      "Pruebas de los procedimientos de recuperación",
      "Adopción de un modelo de consumo"
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "La recuperación automática ante fallos (Automatically recovering from failure) y las pruebas periódicas de los procedimientos de recuperación (Testing recovery procedures) son principios clave del pilar de Fiabilidad."
  },
  {
    "id": 47,
    "question": "¿Qué servicio o funcionalidad de AWS puede utilizar un desarrollador para acceder a los servicios de AWS mediante programación?",
    "options": [
      "AWS Management Console",
      "AWS CodeDeploy",
      "AWS CodePipeline",
      "Kits de desarrollo de software (SDK) de AWS"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Los AWS SDKs (Software Development Kits) permiten a los desarrolladores interactuar con los servicios de AWS directamente desde sus aplicaciones mediante código."
  },
  {
    "id": 48,
    "question": "¿Cuál es una práctica recomendada de AWS para gestionar el usuario raíz (root user) de una cuenta de AWS?",
    "options": [
      "No rotar la contraseña del usuario raíz.",
      "Compartir la contraseña del usuario raíz con el equipo de operaciones.",
      "Habilitar la autenticación multifactor (MFA) para el usuario raíz.",
      "Crear una clave de acceso para el usuario raíz."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS recomienda habilitar Multi-Factor Authentication (MFA) para el usuario root, ya que posee el mayor nivel de privilegios dentro de una cuenta de AWS."
  },
  {
    "id": 49,
    "question": "¿Qué servicio de AWS puede generar un hallazgo cuando se almacena información de identificación personal (PII) dentro de un bucket de Amazon S3?",
    "options": [
      "AWS Trusted Advisor",
      "Amazon GuardDuty",
      "Amazon Macie",
      "Amazon Inspector"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Macie es un servicio de seguridad y privacidad que utiliza Machine Learning y reconocimiento de patrones para descubrir, clasificar y proteger datos sensibles (como PII) almacenados en Amazon S3."
  },
  {
    "id": 50,
    "question": "Una empresa desea mejorar su postura de seguridad y auditoría limitando el acceso entrante a las instancias de Amazon EC2. ¿Qué debería utilizar la empresa para acceder a las instancias de forma remota, en lugar de abrir puertos SSH de entrada y gestionar claves SSH?",
    "options": [
      "Pares de claves de EC2",
      "AWS Identity and Access Management (IAM)",
      "AWS Systems Manager Session Manager",
      "Listas de control de acceso a la red (Network ACLs)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Systems Manager Session Manager permite conectarse de forma segura a instancias EC2 sin necesidad de abrir el puerto SSH (22), administrar claves SSH ni usar servidores bastión."
  },
  {
    "id": 51,
    "question": "Una aplicación está recibiendo ataques de inyección SQL desde múltiples fuentes externas. ¿Qué servicio o funcionalidad de AWS puede ayudar a automatizar la mitigación frente a estos ataques?",
    "options": [
      "AWS WAF",
      "Elastic Load Balancing (ELB)",
      "Grupos de seguridad (Security groups)",
      "ACL de red (Network ACL)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS WAF (Web Application Firewall) es un firewall a nivel de aplicación (capa 7) que permite detectar y bloquear ataques comunes como SQL Injection (SQLi) y Cross-Site Scripting (XSS)."
  },
  {
    "id": 52,
    "question": "¿Qué función se puede utilizar para proteger los buckets de Amazon S3 frente a sobrescrituras o eliminaciones accidentales?",
    "options": [
      "Cifrado del lado del servidor",
      "Puntos de acceso de S3",
      "Políticas de ciclo de vida",
      "Versionado de buckets"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon S3 Versioning (versionado de buckets) permite conservar múltiples versiones de un mismo objeto dentro de un bucket, protegiéndolo contra sobrescrituras o eliminaciones accidentales."
  },
  {
    "id": 53,
    "question": "Un profesional de la nube está desarrollando un plan de recuperación ante desastres y tiene la intención de replicar datos entre varias áreas geográficas. ¿Qué componente de la nube de AWS debería utilizar la empresa para cumplir con estos requisitos?",
    "options": [
      "Cuentas de AWS",
      "Ubicaciones periféricas (Edge locations)",
      "Zonas de disponibilidad (Availability Zones)",
      "Regiones de AWS (AWS Regions)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Las Regiones de AWS (AWS Regions) son ubicaciones geográficas independientes en todo el mundo. Replicar datos entre distintas regiones protege ante desastres que afecten a una región completa."
  },
  {
    "id": 54,
    "question": "¿Cuáles de los siguientes son principios de seguridad del marco de trabajo AWS Well-Architected?",
    "options": [
      "Monitorear, alertar y auditar las acciones y los cambios en los recursos de AWS.",
      "Realizar operaciones como código.",
      "Proteger los datos en tránsito y en reposo.",
      "Implementar globalmente en minutos.",
      "Analizar y atribuir los gastos."
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "El pilar de Seguridad del AWS Well-Architected Framework incluye habilitar la trazabilidad (monitorear, alertar y auditar acciones/cambios) y proteger los datos tanto en tránsito (HTTPS/TLS) como en reposo (cifrado con KMS)."
  },
  {
    "id": 55,
    "question": "Una empresa está migrando una aplicación a AWS. Como parte de la migración, la empresa necesita trasladar la base de datos de la aplicación a Amazon RDS. ¿Qué servicio de AWS debería utilizar la empresa para migrar la base de datos?",
    "options": [
      "AWS Application Migration Service",
      "Migration Evaluator",
      "AWS Schema Conversion Tool (AWS SCT)",
      "AWS Database Migration Service (AWS DMS)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Database Migration Service (AWS DMS) permite migrar bases de datos hacia AWS (como Amazon RDS), desde AWS o entre diferentes motores de bases de datos con mínimo tiempo de inactividad."
  },
  {
    "id": 56,
    "question": "¿Qué oferta de AWS puede asociarse de forma nativa con AWS WAF?",
    "options": [
      "Network Load Balancer (NLB)",
      "Gateway Load Balancer (GWLB)",
      "AWS Lambda",
      "Application Load Balancer (ALB)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS WAF puede asociarse de forma nativa con un Application Load Balancer (ALB) (además de CloudFront y API Gateway) para proteger aplicaciones web en capa 7."
  },
  {
    "id": 57,
    "question": "Una empresa tiene una instancia de Amazon EC2 que debe acceder a AWS Secrets Manager para recuperar credenciales. ¿Qué identidad o servicio requiere la instancia de EC2 para realizar esta tarea?",
    "options": [
      "Grupo de IAM",
      "Grupos de seguridad",
      "Rol de IAM",
      "Autenticación multifactor (MFA)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Un Rol de IAM (IAM Role) permite que una instancia EC2 obtenga permisos temporales para acceder de forma segura a otros servicios de AWS como Secrets Manager sin almacenar credenciales fijas."
  },
  {
    "id": 58,
    "question": "Una empresa cuenta con licencias de software que desea trasladar a AWS, pero el modelo de licenciamiento exige licenciar los núcleos físicos. ¿Cómo puede la empresa cumplir con este requisito en la nube de AWS?",
    "options": [
      "Adquirir instancias reservadas dedicadas (Dedicated Reserved Instances).",
      "Iniciar una instancia de Amazon EC2 con arrendamiento (tenancy) predeterminado.",
      "Iniciar una instancia de Amazon EC2 en un host dedicado (Dedicated Host).",
      "Crear una reserva de capacidad bajo demanda (On-Demand Capacity Reservation)."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon EC2 Dedicated Hosts proporciona un servidor físico dedicado exclusivamente a una cuenta de AWS, brindando visibilidad de sockets y núcleos físicos para cumplir con licencias BYOL."
  },
  {
    "id": 59,
    "question": "Una empresa ejecuta cargas de trabajo de bases de datos MySQL en servidores autogestionados en un centro de datos local. La empresa desea migrar estas cargas de trabajo a un servicio gestionado de AWS. ¿Qué estrategia de migración debería utilizar?",
    "options": [
      "Reubicación",
      "Refactorización",
      "Recompra",
      "Replatformización"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Replatformización (Replatform) consiste en migrar una carga de trabajo a la nube realizando algunas optimizaciones (como pasar de MySQL autogestionado a Amazon RDS) sin cambiar la arquitectura central."
  },
  {
    "id": 60,
    "question": "¿Qué responsabilidad es compartida entre el usuario y AWS?",
    "options": [
      "Proporcionar una clave para el cifrado en el lado del cliente en Amazon S3",
      "Controlar el entorno de los centros de datos físicos de AWS",
      "Proporcionar concienciación y formación",
      "Configurar una instancia de Amazon EC2"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "La concienciación y formación en seguridad (Security Awareness and Training) es una responsabilidad compartida: AWS capacita a sus empleados y el cliente capacita a los suyos en buenas prácticas de uso de AWS."
  },
  {
    "id": 61,
    "question": "Una empresa desea supervisar de forma continua la actividad de su cuenta de AWS, incluidas las acciones realizadas a través de la consola de administración de AWS (AWS Management Console), los kits de desarrollo de software (SDK) de AWS y las herramientas de línea de comandos. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon Inspector",
      "AWS CloudTrail",
      "AWS Trusted Advisor",
      "Amazon CloudWatch"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra y monitorea continuamente las llamadas a la API y la actividad de la cuenta realizada desde la consola, SDKs, CLI y APIs (quién, qué, cuándo, desde dónde y cómo)."
  },
  {
    "id": 62,
    "question": "¿Cuál es una práctica recomendada de IAM para las claves de acceso del usuario raíz (root user) de una cuenta de AWS?",
    "options": [
      "Permitir que el grupo de administradores del sistema utilice las credenciales del usuario raíz para el acceso diario.",
      "Utilizar las credenciales del usuario raíz para acceder a instancias de bases de datos en producción.",
      "Eliminar todas las claves de acceso del usuario raíz, si es posible.",
      "Utilizar las credenciales del usuario raíz para acceder a información confidencial almacenada en AWS."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Una de las mejores prácticas de seguridad de IAM es no utilizar el usuario root para tareas cotidianas y eliminar todas sus claves de acceso (access keys) si existen."
  },
  {
    "id": 63,
    "question": "¿Qué tareas requieren el uso del usuario raíz (root user) de la cuenta de AWS?",
    "options": [
      "Ejecutar aplicaciones en Amazon Elastic Kubernetes Service (Amazon EKS)",
      "Restablecer los permisos de administrador de IAM",
      "Modificar el tipo de una instancia de Amazon EC2",
      "Cerrar una cuenta de AWS",
      "Agrupar recursos en AWS Systems Manager"
    ],
    "correct": [
      1,
      3
    ],
    "multiple": true,
    "explanation": "El usuario raíz (root user) solo debe usarse para tareas exclusivas como restablecer los permisos de administrador de IAM en caso de pérdida accidental y cerrar una cuenta de AWS."
  },
  {
    "id": 64,
    "question": "¿Qué servicio de AWS debería utilizarse para supervisar la utilización de CPU y de red en instancias de Amazon EC2?",
    "options": [
      "Amazon Inspector",
      "Amazon CloudWatch",
      "AWS Config",
      "AWS CloudTrail"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon CloudWatch permite monitorear recursos y aplicaciones mediante métricas (como CPU Utilization, NetworkIn, NetworkOut y operaciones de disco), registros y alarmas."
  },
  {
    "id": 65,
    "question": "¿Qué plan de soporte de AWS incluye un gestor técnico de cuentas (TAM, por sus siglas en inglés) de AWS designado?",
    "options": [
      "AWS Basic Support",
      "AWS Unified Operations",
      "AWS Business Support+",
      "AWS Enterprise Support"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Enterprise Support incluye un Technical Account Manager (TAM) designado que brinda orientación técnica y estratégica, optimización de infraestructura y apoyo en migraciones."
  },
  {
    "id": 66,
    "question": "Una empresa planea utilizar un dispositivo Amazon Snowball Edge para transferir archivos a la nube de AWS. ¿Qué actividades relacionadas con un dispositivo Snowball Edge están disponibles para la empresa sin costo?",
    "options": [
      "Uso del dispositivo Snowball Edge durante un período de 10 días",
      "La transferencia de datos desde Amazon S3 hacia el dispositivo Snowball Edge",
      "La transferencia de datos desde el dispositivo Snowball Edge hacia Amazon S3",
      "Uso diario del dispositivo Snowball Edge después de 10 días"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS cobra por el uso del dispositivo Snowball Edge y por la transferencia de datos salientes (egress), pero la transferencia de datos entrantes desde Snowball Edge hacia Amazon S3 es gratuita."
  },
  {
    "id": 67,
    "question": "Una empresa ha desplegado aplicaciones en instancias de Amazon EC2. La empresa necesita evaluar vulnerabilidades de las aplicaciones e identificar despliegues de infraestructura que no cumplan con las mejores prácticas. ¿Qué servicio de AWS puede utilizar la empresa para cumplir con estos requisitos?",
    "options": [
      "AWS Trusted Advisor",
      "Amazon Inspector",
      "AWS Config",
      "Amazon GuardDuty"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Inspector es un servicio de gestión de vulnerabilidades que evalúa automáticamente instancias EC2 e imágenes de contenedores en busca de vulnerabilidades de software y desviaciones de las mejores prácticas."
  },
  {
    "id": 68,
    "question": "Una empresa tiene un grupo centralizado de usuarios con grandes requisitos de almacenamiento de archivos que han superado el espacio disponible en las instalaciones locales (on-premises). La empresa desea ampliar su capacidad de almacenamiento manteniendo el beneficio de rendimiento de compartir contenido localmente. ¿Cuál es la solución de AWS más eficiente operativamente?",
    "options": [
      "Crear un bucket de Amazon S3 para cada usuario y montar cada bucket usando una utilidad de montaje de sistema de archivos S3.",
      "Configurar y desplegar un File Gateway de AWS Storage Gateway y conectar la estación de trabajo de cada usuario al File Gateway.",
      "Mover el entorno de trabajo de cada usuario a Amazon WorkSpaces y configurar una cuenta de Amazon WorkDocs para cada usuario.",
      "Desplegar una instancia de Amazon EC2, adjuntar un volumen de Amazon EBS con IOPS aprovisionadas y compartir el volumen directamente."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Storage Gateway (File Gateway) amplía el almacenamiento local hacia Amazon S3 manteniendo una caché local de los archivos más usados para ofrecer baja latencia."
  },
  {
    "id": 69,
    "question": "Según las mejores prácticas de seguridad, ¿cómo se debe otorgar acceso a una instancia de Amazon EC2 a un bucket de Amazon S3?",
    "options": [
      "Incrustar la clave secreta y la clave de acceso de un usuario de IAM directamente en el código de la aplicación.",
      "Almacenar la clave secreta y la clave de acceso de un usuario de IAM en un archivo de texto en la instancia EC2.",
      "Hacer que la instancia EC2 asuma un rol de IAM para obtener los privilegios necesarios.",
      "Modificar la política del bucket de S3 para que cualquier servicio pueda cargar archivos en cualquier momento."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Asignar un rol de IAM a la instancia EC2 proporciona credenciales temporales mediante AWS STS sin necesidad de almacenar claves permanentes en la instancia o en el código."
  },
  {
    "id": 70,
    "question": "¿Qué opción es responsabilidad del cliente al utilizar Amazon DynamoDB según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Seguridad física de DynamoDB",
      "Aplicación de parches a DynamoDB",
      "Acceso a las tablas de DynamoDB",
      "Cifrado de datos en reposo en DynamoDB"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS gestiona la infraestructura física, los parches y el cifrado subyacente de DynamoDB, pero el cliente es responsable de controlar quién tiene acceso a sus tablas mediante IAM."
  },
  {
    "id": 71,
    "question": "¿Qué opción es una perspectiva que incluye capacidades fundamentales del AWS Cloud Adoption Framework (AWS CAF)?",
    "options": [
      "Sostenibilidad",
      "Eficiencia del rendimiento",
      "Gobernanza",
      "Fiabilidad"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Gobernanza (Governance) es una de las seis perspectivas del AWS CAF; las demás opciones corresponden a pilares del AWS Well-Architected Framework."
  },
  {
    "id": 72,
    "question": "Una empresa ejecuta y administra su propio entorno Docker en instancias de Amazon EC2. La empresa desea una alternativa que ayude a gestionar el tamaño del clúster, la programación (scheduling) y el mantenimiento del entorno. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Lambda",
      "Amazon RDS",
      "AWS Fargate",
      "Amazon Athena"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Fargate es un motor de computación sin servidor (serverless) para contenedores que elimina la necesidad de aprovisionar y administrar servidores o clústeres de EC2."
  },
  {
    "id": 73,
    "question": "Una empresa desea ejecutar una base de datos NoSQL en instancias de Amazon EC2. ¿Qué tarea es responsabilidad de AWS en este escenario?",
    "options": [
      "Actualizar el sistema operativo invitado de las instancias EC2.",
      "Mantener la alta disponibilidad en la capa de base de datos.",
      "Aplicar parches a la infraestructura física que aloja las instancias EC2.",
      "Configurar el firewall del grupo de seguridad."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS es responsable de la seguridad DE la nube, lo que incluye mantener y aplicar parches a la infraestructura física que aloja las instancias EC2."
  },
  {
    "id": 74,
    "question": "¿Qué servicios o herramientas de AWS pueden identificar oportunidades de ajuste de tamaño (rightsizing) para instancias de Amazon EC2?",
    "options": [
      "AWS Cost Explorer",
      "AWS Billing Conductor",
      "Amazon CodeGuru",
      "Amazon SageMaker",
      "AWS Compute Optimizer"
    ],
    "correct": [
      0,
      4
    ],
    "multiple": true,
    "explanation": "Tanto AWS Cost Explorer (recomendaciones de rightsizing) como AWS Compute Optimizer (análisis con Machine Learning) analizan la utilización de EC2 para recomendar el tamaño óptimo."
  },
  {
    "id": 75,
    "question": "¿Cuáles de las siguientes opciones son beneficios de usar AWS Trusted Advisor?",
    "options": [
      "Proporcionar orquestación de contenedores de alto rendimiento",
      "Crear y rotar claves de cifrado",
      "Detectar recursos infrautilizados para ahorrar costos",
      "Mejorar la seguridad monitoreando proactivamente el entorno de AWS",
      "Implementar etiquetado obligatorio en todos los recursos de AWS"
    ],
    "correct": [
      2,
      3
    ],
    "multiple": true,
    "explanation": "AWS Trusted Advisor inspecciona tu entorno de AWS para detectar recursos infrautilizados (ahorro de costos) y problemas de seguridad de forma proactiva."
  },
  {
    "id": 76,
    "question": "¿Cuál de las siguientes opciones es una ventaja que experimentan los usuarios al migrar cargas de trabajo locales (on-premises) a la nube de AWS?",
    "options": [
      "Eliminación de los gastos de operación y mantenimiento de centros de datos",
      "Descuentos en precios idénticos a los de los proveedores de hardware",
      "Distribución de todos los controles operativos a AWS",
      "Eliminación total de los gastos operativos"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Migrar a AWS elimina los gastos asociados con la compra, operación y mantenimiento de centros de datos físicos propios."
  },
  {
    "id": 77,
    "question": "Una empresa desea administrar los servicios de TI desplegados y gobernar sus plantillas de infraestructura como código (IaC). ¿Qué servicio de AWS cumplirá con este requisito?",
    "options": [
      "AWS Resource Explorer",
      "AWS Service Catalog",
      "AWS Organizations",
      "AWS Systems Manager"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Service Catalog permite crear, administrar y gobernar catálogos de servicios de TI y plantillas IaC aprobadas para su uso en la organización."
  },
  {
    "id": 78,
    "question": "¿Qué servicio o herramienta de AWS ayuda a los usuarios a visualizar, comprender y gestionar el gasto y el uso a lo largo del tiempo?",
    "options": [
      "AWS Organizations",
      "AWS Pricing Calculator",
      "AWS Cost Explorer",
      "AWS Service Catalog"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Cost Explorer proporciona gráficos e informes interactivos para visualizar, analizar y gestionar los costos y el uso de AWS a lo largo del tiempo."
  },
  {
    "id": 79,
    "question": "Una empresa utiliza una plataforma central de datos para gestionar múltiples tipos de datos de sus clientes. La empresa desea usar servicios de AWS para descubrir, transformar y visualizar los datos. ¿Qué combinación de servicios de AWS debería utilizar?",
    "options": [
      "AWS Glue",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon Redshift",
      "Amazon QuickSight",
      "Amazon Quantum Ledger Database (Amazon QLDB)"
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "AWS Glue permite descubrir, catalogar y transformar datos (ETL sin servidor), mientras que Amazon QuickSight permite crear paneles interactivos de inteligencia empresarial para visualizarlos."
  },
  {
    "id": 80,
    "question": "Una empresa global desea migrar sus aplicaciones de terceros a la nube de AWS y necesita ayuda de un equipo global de expertos para completar la migración de forma más rápida y confiable siguiendo las mejores prácticas internas de AWS. ¿Qué servicio o recurso de AWS cumplirá con estos requisitos?",
    "options": [
      "AWS Support",
      "AWS Professional Services",
      "AWS Launch Wizard",
      "AWS Managed Services (AMS)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Professional Services es un equipo global de expertos de AWS que colabora directamente con las empresas para planificar y ejecutar migraciones complejas siguiendo las mejores prácticas."
  },
  {
    "id": 81,
    "question": "Una plataforma de aprendizaje en línea necesita ejecutar una aplicación durante 2 meses cada año en instancias de Amazon EC2. Se debe evitar cualquier interrupción de la aplicación durante esos 2 meses. ¿Qué opción de compra de EC2 cumplirá con estos requisitos de la manera más rentable?",
    "options": [
      "Instancias reservadas (Reserved Instances)",
      "Hosts dedicados (Dedicated Hosts)",
      "Instancias Spot (Spot Instances)",
      "Instancias bajo demanda (On-Demand Instances)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Las instancias On-Demand permiten pagar solo por el tiempo de uso (2 meses al año) sin compromisos de 1 o 3 años y sin riesgo de interrupciones."
  },
  {
    "id": 82,
    "question": "Un desarrollador desea desplegar una aplicación rápidamente en AWS sin crear manualmente los recursos necesarios. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "Amazon EC2",
      "AWS Elastic Beanstalk",
      "AWS CodeBuild",
      "Amazon Personalize"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Elastic Beanstalk es un servicio PaaS que aprovisiona automáticamente la infraestructura necesaria (EC2, balanceo de carga, autoescalado) a partir del código subido."
  },
  {
    "id": 83,
    "question": "Una empresa almacena datos confidenciales de clientes en un bucket de Amazon S3 y desea protegerlos contra eliminaciones o sobrescrituras accidentales. ¿Qué función de S3 debería utilizar?",
    "options": [
      "Reglas de ciclo de vida de S3 (S3 Lifecycle rules)",
      "Control de versiones de S3 (S3 Versioning)",
      "Políticas de bucket de S3",
      "Cifrado del lado del servidor de S3"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "S3 Versioning conserva múltiples versiones de cada objeto en un bucket, permitiendo recuperar datos ante eliminaciones o sobrescrituras accidentales."
  },
  {
    "id": 84,
    "question": "¿Qué servicio de AWS proporciona la capacidad de administrar infraestructura como código (IaC)?",
    "options": [
      "AWS CodePipeline",
      "AWS CodeDeploy",
      "AWS Direct Connect",
      "AWS CloudFormation"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS CloudFormation permite modelar y aprovisionar recursos de infraestructura en AWS de forma automatizada mediante plantillas YAML o JSON."
  },
  {
    "id": 85,
    "question": "Una empresa de videojuegos en línea necesita elegir una opción de compra para ejecutar sus instancias de Amazon EC2 durante 1 año. El tráfico web es constante y cualquier aumento es predecible. Las instancias deben estar en línea sin interrupciones. ¿Qué opción es la más rentable?",
    "options": [
      "Instancias bajo demanda (On-Demand Instances)",
      "Instancias reservadas (Reserved Instances)",
      "Instancias Spot (Spot Instances)",
      "Spot Fleet"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Reserved Instances ofrecen grandes descuentos a cambio de un compromiso de 1 o 3 años, ideales para cargas de trabajo constantes, predecibles y sin interrupciones."
  },
  {
    "id": 86,
    "question": "¿Qué servicio o función de AWS permite a un usuario establecer una conexión de red dedicada entre el centro de datos local de una empresa y la nube de AWS?",
    "options": [
      "AWS Direct Connect",
      "Emparejamiento de VPC (VPC peering)",
      "AWS VPN",
      "Amazon Route 53"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Direct Connect establece una conexión de red física privada y dedicada entre un centro de datos local y AWS, evitando Internet público."
  },
  {
    "id": 87,
    "question": "¿Qué opción representa una ubicación física de la infraestructura global de AWS?",
    "options": [
      "AWS DataSync",
      "Región de AWS (AWS Region)",
      "Amazon Connect",
      "AWS Organizations"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Una AWS Region es una ubicación geográfica física independiente compuesta por múltiples Zonas de Disponibilidad (Availability Zones)."
  },
  {
    "id": 88,
    "question": "Una empresa desea proteger su información, sistemas y activos en la nube de AWS mientras realiza tareas de evaluación y mitigación de riesgos. ¿Qué pilar del AWS Well-Architected Framework respalda estos objetivos?",
    "options": [
      "Fiabilidad",
      "Seguridad",
      "Excelencia operativa",
      "Eficiencia del rendimiento"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "El pilar de Seguridad (Security) se centra en proteger la información, los sistemas y los activos mediante evaluaciones de riesgo y estrategias de mitigación."
  },
  {
    "id": 89,
    "question": "¿Cuál es el propósito de tener un Internet Gateway dentro de una VPC?",
    "options": [
      "Crear una conexión VPN hacia la VPC",
      "Permitir la comunicación entre la VPC e Internet",
      "Imponer restricciones de ancho de banda al tráfico de Internet",
      "Balancear el tráfico de Internet entre instancias de Amazon EC2"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Un Internet Gateway (IGW) permite la comunicación bidireccional entre las instancias dentro de una VPC e Internet público."
  },
  {
    "id": 90,
    "question": "Una empresa ejecuta una aplicación monolítica local que no escala y es difícil de mantener. Planea migrarla a AWS y dividirla en microservicios. ¿Qué buena práctica del AWS Well-Architected Framework está siguiendo?",
    "options": [
      "Integrar pruebas funcionales como parte del despliegue en AWS.",
      "Usar automatización para desplegar cambios.",
      "Desplegar la aplicación en múltiples ubicaciones.",
      "Implementar dependencias débilmente acopladas (loosely coupled)."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Dividir un monolito en microservicios aplica el principio de acoplamiento débil (loose coupling), permitiendo escalar, actualizar y aislar fallos de cada componente de forma independiente."
  },
  {
    "id": 91,
    "question": "Una empresa tiene una cuenta de AWS y desea auditar los detalles de rotación de contraseñas y claves de acceso con fines de cumplimiento. ¿Qué servicio o herramienta de AWS cumplirá con este requisito?",
    "options": [
      "IAM Access Analyzer",
      "AWS Artifact",
      "Informe de credenciales de IAM (IAM credential report)",
      "AWS Audit Manager"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El IAM Credential Report genera un archivo CSV con el estado de todos los usuarios y sus credenciales (contraseñas, claves de acceso y fechas de rotación)."
  },
  {
    "id": 92,
    "question": "Una empresa desea recibir una notificación cuando se alcance un umbral específico de costos en AWS. ¿Qué servicios o herramientas de AWS puede utilizar?",
    "options": [
      "Amazon Simple Queue Service (Amazon SQS)",
      "AWS Budgets",
      "Cost Explorer",
      "Amazon CloudWatch",
      "AWS Cost and Usage Report"
    ],
    "correct": [
      1,
      3
    ],
    "multiple": true,
    "explanation": "AWS Budgets permite configurar presupuestos con alertas de umbral, y Amazon CloudWatch permite crear alarmas de facturación sobre los cargos estimados."
  },
  {
    "id": 93,
    "question": "¿Qué servicio o recurso de AWS proporciona respuestas a las preguntas frecuentes relacionadas con la seguridad que AWS recibe de sus usuarios?",
    "options": [
      "AWS Artifact",
      "Amazon Connect",
      "AWS Chatbot",
      "AWS Knowledge Center"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Knowledge Center es el repositorio central de artículos, preguntas frecuentes (FAQs) y guías creadas por expertos de AWS."
  },
  {
    "id": 94,
    "question": "¿Qué tareas son responsabilidad del cliente según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Configurar el firewall del grupo de seguridad proporcionado por AWS.",
      "Clasificar los activos de la empresa en la nube de AWS.",
      "Determinar qué Zonas de Disponibilidad usar para los buckets de Amazon S3.",
      "Aplicar parches o actualizar Amazon DynamoDB.",
      "Seleccionar instancias de Amazon EC2 para ejecutar AWS Lambda."
    ],
    "correct": [
      0,
      1
    ],
    "multiple": true,
    "explanation": "El cliente es responsable de configurar los grupos de seguridad (firewalls) y clasificar sus propios datos y activos en la nube de AWS."
  },
  {
    "id": 95,
    "question": "¿Cuáles de las siguientes opciones son pilares del AWS Well-Architected Framework?",
    "options": [
      "Disponibilidad",
      "Fiabilidad",
      "Escalabilidad",
      "Diseño responsivo",
      "Excelencia operativa"
    ],
    "correct": [
      1,
      4
    ],
    "multiple": true,
    "explanation": "Los pilares del AWS Well-Architected Framework incluyen Excelencia operativa, Seguridad, Fiabilidad, Eficiencia del rendimiento, Optimización de costos y Sostenibilidad."
  },
  {
    "id": 96,
    "question": "¿Qué servicio o función de AWS se utiliza para enviar tanto mensajes de texto (SMS) como correos electrónicos desde aplicaciones distribuidas?",
    "options": [
      "Amazon Simple Notification Service (Amazon SNS)",
      "Amazon Simple Email Service (Amazon SES)",
      "Alertas de Amazon CloudWatch",
      "Amazon Simple Queue Service (Amazon SQS)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon SNS es un servicio de mensajería pub/sub que admite múltiples protocolos de entrega, incluidos SMS, correo electrónico, notificaciones push y HTTP/HTTPS."
  },
  {
    "id": 97,
    "question": "Un usuario necesita acceso programático a los recursos de AWS mediante la AWS CLI o la API de AWS. ¿Qué opción le proporcionará el acceso adecuado?",
    "options": [
      "Amazon Inspector",
      "Claves de acceso (Access keys)",
      "Claves públicas SSH",
      "Claves de AWS Key Management Service (AWS KMS)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las claves de acceso (Access Key ID y Secret Access Key) autentican solicitudes programáticas a AWS a través de la CLI, SDKs y APIs."
  },
  {
    "id": 98,
    "question": "Una empresa ejecuta miles de simulaciones simultáneas usando AWS Batch. Cada simulación es sin estado (stateless), tolerante a fallos y dura hasta 3 horas. ¿Qué modelo de precios permite optimizar costos y cumplir estos requisitos?",
    "options": [
      "Instancias reservadas (Reserved Instances)",
      "Instancias Spot (Spot Instances)",
      "Instancias bajo demanda (On-Demand Instances)",
      "Instancias dedicadas (Dedicated Instances)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Spot Instances ofrecen hasta un 90% de descuento y son ideales para cargas de trabajo stateless, tolerantes a fallos y de corta duración gestionadas por AWS Batch."
  },
  {
    "id": 99,
    "question": "¿Qué significa el concepto de agilidad en la computación en la nube de AWS?",
    "options": [
      "La velocidad a la que se implementan los recursos de AWS",
      "La velocidad a la que AWS crea nuevas regiones",
      "La capacidad de experimentar rápidamente",
      "La eliminación de la capacidad desperdiciada",
      "El bajo costo de entrada a la computación en la nube"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "La agilidad en AWS se refiere a la rapidez con la que se pueden aprovisionar recursos y a la capacidad de experimentar, probar e innovar rápidamente."
  },
  {
    "id": 100,
    "question": "Una empresa necesita bloquear ataques de inyección SQL. ¿Qué servicio o función de AWS puede cumplir con este requisito?",
    "options": [
      "AWS WAF",
      "AWS Shield",
      "ACL de red (Network ACLs)",
      "Grupos de seguridad (Security groups)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS WAF inspecciona solicitudes HTTP/HTTPS en capa 7 y permite bloquear ataques comunes a aplicaciones web como inyección SQL y XSS."
  },
  {
    "id": 101,
    "question": "¿Qué servicio o función de AWS identifica si un bucket de Amazon S3 o un rol de IAM se ha compartido con una entidad externa?",
    "options": [
      "AWS Service Catalog",
      "AWS Systems Manager",
      "AWS IAM Access Analyzer",
      "AWS Organizations"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS IAM Access Analyzer analiza las políticas de recursos para identificar buckets de S3, roles de IAM y otros recursos compartidos con entidades externas."
  },
  {
    "id": 102,
    "question": "Un profesional de la nube necesita obtener informes de cumplimiento de AWS antes de migrar un entorno a la nube de AWS. ¿Cómo se pueden generar estos informes?",
    "options": [
      "Contactar al equipo de cumplimiento de AWS.",
      "Descargar los informes desde AWS Artifact.",
      "Abrir un caso con AWS Support.",
      "Generar los informes con Amazon Macie."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Artifact es el portal de autoservicio que proporciona acceso bajo demanda a informes de cumplimiento (SOC, PCI, ISO) y acuerdos de AWS."
  },
  {
    "id": 103,
    "question": "Una empresa de comercio electrónico ha migrado su infraestructura de TI de un centro de datos local a la nube de AWS. ¿Qué costo es responsabilidad directa de la empresa?",
    "options": [
      "Costo de las licencias de software de aplicaciones",
      "Costo de la infraestructura de hardware en AWS",
      "Costo de la energía eléctrica de los servidores de AWS",
      "Costo de la seguridad física del centro de datos de AWS"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS cubre los costos de hardware, energía y seguridad física de sus centros de datos; el cliente es responsable de las licencias del software de sus aplicaciones."
  },
  {
    "id": 104,
    "question": "Una empresa está configurando AWS Identity and Access Management (IAM) en una cuenta de AWS. ¿Qué recomendación cumple con las mejores prácticas de seguridad de IAM?",
    "options": [
      "Usar las claves de acceso del usuario raíz de la cuenta para tareas administrativas.",
      "Otorgar permisos amplios para que todos los empleados puedan acceder a los recursos que necesiten.",
      "Activar la autenticación multifactor (MFA) para mayor seguridad durante el inicio de sesión.",
      "Evitar rotar credenciales para prevenir problemas en aplicaciones de producción."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Activar MFA añade una capa adicional de protección al inicio de sesión y es una de las principales mejores prácticas de seguridad en IAM."
  },
  {
    "id": 105,
    "question": "¿A qué se refiere la elasticidad en la nube de AWS?",
    "options": [
      "Qué tan rápido se puede reiniciar una instancia de Amazon EC2",
      "La capacidad de ajustar el tamaño de los recursos a medida que cambia la demanda",
      "La cantidad máxima de RAM que puede usar una instancia de Amazon EC2",
      "El modelo de facturación de pago por uso",
      "La facilidad con la que se pueden aprovisionar recursos cuando se necesitan"
    ],
    "correct": [
      1,
      4
    ],
    "multiple": true,
    "explanation": "La elasticidad en AWS implica la capacidad de escalar y ajustar recursos dinámicamente según cambia la demanda y la facilidad para aprovisionarlos cuando se requieren."
  },
  {
    "id": 106,
    "question": "¿Qué servicio permite a los clientes auditar las llamadas a la API en sus cuentas de AWS?",
    "options": [
      "AWS CloudTrail",
      "AWS Trusted Advisor",
      "Amazon Inspector",
      "AWS X-Ray"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra y audita todas las llamadas a la API realizadas en una cuenta de AWS para gobernanza, cumplimiento y análisis de seguridad."
  },
  {
    "id": 107,
    "question": "¿Cuál es una responsabilidad del cliente al utilizar AWS Lambda según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Administrar el código dentro de la función Lambda",
      "Confirmar que el hardware funciona en el centro de datos",
      "Aplicar parches al sistema operativo",
      "Apagar las funciones Lambda cuando ya no estén en uso"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "En AWS Lambda, AWS gestiona el hardware, el sistema operativo y el entorno de ejecución, mientras que el cliente es responsable de su código y dependencias."
  },
  {
    "id": 108,
    "question": "Una empresa tiene 5 TB de datos almacenados en Amazon S3 y planea ejecutar consultas ocasionales sobre ellos para análisis. ¿Qué servicio de AWS debería usar de la manera más rentable?",
    "options": [
      "Amazon Redshift",
      "Amazon Athena",
      "Amazon Kinesis",
      "Amazon RDS"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Athena es un servicio de consultas SQL sin servidor sobre datos en S3 en el que solo se paga por las consultas ejecutadas, ideal para análisis ocasionales."
  },
  {
    "id": 109,
    "question": "¿Qué servicio de AWS se puede utilizar sin costo adicional?",
    "options": [
      "Amazon SageMaker",
      "AWS Config",
      "AWS Organizations",
      "Amazon CloudWatch"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Organizations se ofrece sin cargo adicional; solo se paga por los recursos de AWS que consuman las cuentas administradas."
  },
  {
    "id": 110,
    "question": "¿Qué capacidad del AWS Cloud Adoption Framework (AWS CAF) pertenece a la perspectiva de Personas (People)?",
    "options": [
      "Arquitectura de datos",
      "Gestión de eventos",
      "Fluidez en la nube (Cloud fluency)",
      "Asociación estratégica"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "La fluidez en la nube (Cloud fluency) pertenece a la perspectiva de Personas del AWS CAF, enfocada en desarrollar habilidades y cultura en la nube."
  },
  {
    "id": 111,
    "question": "Una empresa desea asumir un compromiso inicial para el uso continuo de sus instancias de Amazon EC2 en producción a cambio de un menor costo general. ¿Qué opciones de precios cumplen con estos requisitos al menor costo?",
    "options": [
      "Instancias Spot (Spot Instances)",
      "Instancias bajo demanda (On-Demand Instances)",
      "Instancias reservadas (Reserved Instances)",
      "Savings Plans",
      "Hosts dedicados (Dedicated Hosts)"
    ],
    "correct": [
      2,
      3
    ],
    "multiple": true,
    "explanation": "Tanto Reserved Instances como Savings Plans ofrecen descuentos significativos a cambio de un compromiso de uso de 1 o 3 años para cargas de producción continuas."
  },
  {
    "id": 112,
    "question": "Una empresa desea migrar sus bases de datos relacionales locales a la nube de AWS utilizando infraestructura lo más cercana posible a su ubicación geográfica actual. ¿Qué servicio o recurso de AWS debe usar para seleccionar el área de despliegue de Amazon RDS?",
    "options": [
      "Amazon Connect",
      "AWS Wavelength",
      "Regiones de AWS (AWS Regions)",
      "AWS Direct Connect"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las AWS Regions son ubicaciones geográficas donde se despliegan recursos como Amazon RDS, permitiendo elegir la región más cercana para reducir la latencia."
  },
  {
    "id": 113,
    "question": "Una empresa está explorando el uso de la nube de AWS y necesita crear una estimación de costos para un proyecto antes de aprovisionar la infraestructura. ¿Qué servicio o función puede utilizar?",
    "options": [
      "Capa gratuita de AWS (AWS Free Tier)",
      "AWS Pricing Calculator",
      "AWS Billing and Cost Management",
      "AWS Cost and Usage Report"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Pricing Calculator permite modelar arquitecturas y estimar los costos mensuales y anuales antes de desplegar recursos en AWS."
  },
  {
    "id": 114,
    "question": "Una empresa está construyendo una aplicación que necesita entregar imágenes y videos globalmente con latencia mínima. ¿Qué enfoque permite lograrlo de manera rentable?",
    "options": [
      "Entregar el contenido a través de Amazon CloudFront.",
      "Almacenar el contenido en Amazon S3 y habilitar la replicación entre regiones.",
      "Implementar una VPN entre múltiples regiones de AWS.",
      "Entregar el contenido a través de AWS PrivateLink."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon CloudFront es una red de entrega de contenido (CDN) que almacena en caché archivos en ubicaciones periféricas (edge locations) cercanas a los usuarios globales."
  },
  {
    "id": 115,
    "question": "¿Qué opción es un beneficio de las economías de escala basado en las ventajas de la computación en la nube?",
    "options": [
      "La capacidad de cambiar gastos variables por gastos fijos",
      "Mayor velocidad y agilidad",
      "Menores costos variables frente a costos fijos",
      "Mayores costos operativos en los centros de datos"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Gracias al enorme volumen de clientes de AWS, las economías de escala reducen los costos unitarios, resultando en menores costos variables para los usuarios."
  },
  {
    "id": 116,
    "question": "¿Cuál de los siguientes es un marco de desarrollo de software que una empresa puede usar para definir recursos en la nube como código y aprovisionarlos mediante AWS CloudFormation?",
    "options": [
      "AWS CLI",
      "AWS Developer Center",
      "AWS Cloud Development Kit (AWS CDK)",
      "AWS CodeStar"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS CDK permite definir infraestructura en la nube utilizando lenguajes de programación conocidos (TypeScript, Python, Java, .NET) y sintetizar plantillas de CloudFormation."
  },
  {
    "id": 117,
    "question": "Una empresa está desarrollando una aplicación que utiliza múltiples servicios de AWS y necesita credenciales temporales con privilegios limitados para autenticarse con otras APIs de AWS. ¿Qué servicio o función debe utilizar?",
    "options": [
      "Amazon API Gateway",
      "Usuarios de IAM",
      "AWS Security Token Service (AWS STS)",
      "Perfiles de instancia de IAM"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS STS emite credenciales de seguridad temporales con privilegios limitados y tiempo de expiración para autenticar aplicaciones con APIs de AWS."
  },
  {
    "id": 118,
    "question": "¿Qué servicio de AWS es un servicio de gestión de postura de seguridad en la nube (CSPM) que agrega alertas de varios servicios de AWS y productos de socios en un formato estandarizado?",
    "options": [
      "AWS Security Hub",
      "AWS Trusted Advisor",
      "Amazon EventBridge",
      "Amazon GuardDuty"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Security Hub es un servicio CSPM que centraliza y estandariza alertas y hallazgos de seguridad de servicios como GuardDuty, Inspector, IAM Access Analyzer y socios."
  },
  {
    "id": 119,
    "question": "¿Qué servicio de AWS se proporciona siempre sin cargo?",
    "options": [
      "Amazon S3",
      "AWS Identity and Access Management (IAM)",
      "Elastic Load Balancers",
      "AWS WAF"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS IAM es un servicio gratuito que permite administrar usuarios, grupos, roles y permisos sin costo adicional."
  },
  {
    "id": 120,
    "question": "Para reducir costos, una empresa planea migrar una base de datos NoSQL a AWS. ¿Qué servicio de AWS está completamente administrado y puede escalar automáticamente la capacidad de rendimiento según la demanda?",
    "options": [
      "Amazon Redshift",
      "Amazon Aurora",
      "Amazon DynamoDB",
      "Amazon RDS"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon DynamoDB es una base de datos NoSQL completamente administrada que escala automáticamente su capacidad de lectura y escritura según la demanda."
  },
  {
    "id": 121,
    "question": "Una empresa utiliza Amazon DynamoDB. ¿Qué tarea es responsabilidad de la empresa según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Aplicar parches al sistema operativo.",
      "Aprovisionar hosts.",
      "Administrar los permisos de acceso a la base de datos.",
      "Asegurar el sistema operativo."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "En DynamoDB, AWS gestiona la infraestructura y el sistema operativo, mientras que el cliente es responsable de administrar los permisos de acceso mediante IAM."
  },
  {
    "id": 122,
    "question": "Una empresa tiene un entorno de pruebas en AWS y planea probar una aplicación cuyas pruebas pueden interrumpirse y no necesitan ejecutarse continuamente. ¿Qué opción de compra de Amazon EC2 es la más rentable?",
    "options": [
      "Instancias bajo demanda (On-Demand Instances)",
      "Instancias dedicadas (Dedicated Instances)",
      "Instancias Spot (Spot Instances)",
      "Instancias reservadas (Reserved Instances)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las Spot Instances ofrecen hasta un 90% de descuento y son la opción más rentable para cargas de trabajo de prueba flexibles que toleran interrupciones."
  },
  {
    "id": 123,
    "question": "¿Qué servicio de AWS brinda a los usuarios la capacidad de descubrir y proteger datos confidenciales almacenados en buckets de Amazon S3?",
    "options": [
      "Amazon Macie",
      "Amazon Detective",
      "Amazon GuardDuty",
      "AWS IAM Access Analyzer"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon Macie utiliza Machine Learning y coincidencia de patrones para descubrir, clasificar y proteger datos confidenciales (como PII) en Amazon S3."
  },
  {
    "id": 124,
    "question": "¿Cuáles de los siguientes servicios se pueden utilizar para bloquear el tráfico de red hacia una instancia?",
    "options": [
      "Grupos de seguridad (Security groups)",
      "Registros de flujo de Amazon VPC (VPC flow logs)",
      "ACL de red (Network ACLs)",
      "Amazon CloudWatch",
      "AWS CloudTrail"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "Los Security Groups (a nivel de instancia, con estado) y las Network ACLs (a nivel de subred, sin estado) actúan como firewalls para controlar y bloquear tráfico de red."
  },
  {
    "id": 125,
    "question": "¿Qué servicio de AWS puede identificar cuándo se terminó una instancia de Amazon EC2?",
    "options": [
      "AWS Identity and Access Management (IAM)",
      "AWS CloudTrail",
      "AWS Compute Optimizer",
      "Amazon EventBridge"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra todas las llamadas a la API, incluida la terminación de instancias EC2, registrando quién la realizó, cuándo y desde dónde."
  },
  {
    "id": 126,
    "question": "¿Cuál de las siguientes opciones es una base de datos completamente administrada compatible con MySQL?",
    "options": [
      "Amazon S3",
      "Amazon DynamoDB",
      "Amazon Redshift",
      "Amazon Aurora"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon Aurora es un motor de base de datos relacional completamente administrado compatible con MySQL y PostgreSQL."
  },
  {
    "id": 127,
    "question": "¿Qué servicio de AWS admite una arquitectura híbrida que permite a los usuarios extender la infraestructura, servicios, APIs y herramientas de AWS a centros de datos o instalaciones locales?",
    "options": [
      "AWS Snowmobile",
      "AWS Local Zones",
      "AWS Outposts",
      "AWS Fargate"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Outposts lleva infraestructura, servicios y APIs de AWS directamente a instalaciones locales (on-premises) para una experiencia de nube híbrida consistente."
  },
  {
    "id": 128,
    "question": "¿Qué servicio de AWS puede ejecutar una base de datos PostgreSQL administrada que proporcione procesamiento de transacciones en línea (OLTP)?",
    "options": [
      "Amazon DynamoDB",
      "Amazon Athena",
      "Amazon RDS",
      "Amazon EMR"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon RDS es un servicio de bases de datos relacionales administradas que admite PostgreSQL y está diseñado para cargas de trabajo transaccionales (OLTP)."
  },
  {
    "id": 129,
    "question": "Una empresa desea proporcionar escritorios virtuales Windows administrados y aplicaciones a sus empleados remotos a través de conexiones de red seguras. ¿Qué servicios de AWS puede utilizar?",
    "options": [
      "Amazon Connect",
      "Amazon AppStream 2.0",
      "Amazon WorkSpaces",
      "AWS Site-to-Site VPN",
      "Amazon Elastic Container Service (Amazon ECS)"
    ],
    "correct": [
      2,
      3
    ],
    "multiple": true,
    "explanation": "Amazon WorkSpaces proporciona escritorios virtuales Windows administrados (DaaS) y AWS Site-to-Site VPN establece conexiones de red cifradas y seguras."
  },
  {
    "id": 130,
    "question": "Una empresa desea monitorear grupos de seguridad mal configurados que permitan acceso sin restricciones a puertos específicos. ¿Qué servicio de AWS cumplirá con este requisito?",
    "options": [
      "AWS Trusted Advisor",
      "Amazon CloudWatch",
      "Amazon GuardDuty",
      "AWS Health Dashboard"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Trusted Advisor realiza comprobaciones de seguridad automatizadas que detectan grupos de seguridad con acceso sin restricciones (0.0.0.0/0) en puertos sensibles."
  },
  {
    "id": 131,
    "question": "¿Qué servicio de AWS es una base de datos clave-valor que proporciona latencia inferior a un milisegundo a gran escala?",
    "options": [
      "Amazon DynamoDB",
      "Amazon Aurora",
      "Amazon DocumentDB (compatible con MongoDB)",
      "Amazon Neptune"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon DynamoDB es una base de datos NoSQL clave-valor y de documentos completamente administrada, diseñada para ofrecer latencia de milisegundos de un solo dígito a cualquier escala."
  },
  {
    "id": 132,
    "question": "Una empresa está implementando un proyecto de investigación de aprendizaje automático (ML) que requerirá mucha potencia de cálculo durante varios meses. Los trabajos de procesamiento no necesitan ejecutarse en momentos específicos. ¿Qué opción de compra de Amazon EC2 cumplirá estos requisitos al menor costo?",
    "options": [
      "Instancias bajo demanda (On-Demand Instances)",
      "Instancias Spot (Spot Instances)",
      "Instancias reservadas (Reserved Instances)",
      "Instancias dedicadas (Dedicated Instances)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Spot Instances ofrecen el menor costo (hasta 90% de descuento) y son ideales para trabajos de ML flexibles que pueden pausarse y reanudarse."
  },
  {
    "id": 133,
    "question": "¿Qué servicios o funciones de AWS proporcionan soluciones de recuperación ante desastres para instancias de Amazon EC2?",
    "options": [
      "Instancias reservadas de EC2 (EC2 Reserved Instances)",
      "Imágenes de máquina de Amazon EC2 (AMIs)",
      "Instantáneas (snapshots) de Amazon Elastic Block Store (Amazon EBS)",
      "AWS Shield",
      "Amazon GuardDuty"
    ],
    "correct": [
      1,
      2
    ],
    "multiple": true,
    "explanation": "Las AMIs de EC2 permiten relanzar instancias rápidamente en otra región y los snapshots de EBS permiten restaurar volúmenes de datos en un punto en el tiempo."
  },
  {
    "id": 134,
    "question": "¿Qué servicio de AWS proporciona acceso por línea de comandos a herramientas y recursos de AWS directamente desde un navegador web?",
    "options": [
      "AWS CloudHSM",
      "AWS CloudShell",
      "Amazon WorkSpaces",
      "AWS Cloud Map"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS CloudShell es un entorno de shell preautenticado basado en navegador accesible directamente desde la consola de administración de AWS."
  },
  {
    "id": 135,
    "question": "Un ingeniero de redes necesita construir una arquitectura de nube híbrida que conecte redes locales a AWS mediante AWS Direct Connect. La empresa tiene unas pocas VPC en una región y espera escalar a cientos de VPC con el tiempo. ¿Qué servicio o función debe usar para simplificar y escalar esta conectividad?",
    "options": [
      "Puntos de enlace de VPC (VPC endpoints)",
      "AWS Transit Gateway",
      "Amazon Route 53",
      "AWS Secrets Manager"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Transit Gateway actúa como un concentrador (hub) central de red para conectar cientos de VPC y redes locales de forma simplificada y escalable."
  },
  {
    "id": 136,
    "question": "Una empresa desea evaluar su preparación operativa e identificar y mitigar riesgos operativos antes del lanzamiento de un nuevo producto. ¿Qué plan de AWS Support ofrece orientación y soporte para este tipo de eventos sin cargo adicional?",
    "options": [
      "AWS Business Support",
      "AWS Basic Support",
      "AWS Developer Support",
      "AWS Enterprise Support"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Enterprise Support incluye revisiones de preparación operativa (ORR) y gestión de eventos de infraestructura con orientación proactiva de un TAM."
  },
  {
    "id": 137,
    "question": "Una empresa desea establecer un cronograma para rotar las credenciales de usuarios de bases de datos. ¿Qué servicio de AWS respaldará este requisito con la MENOR carga operativa?",
    "options": [
      "AWS Systems Manager",
      "AWS Secrets Manager",
      "AWS License Manager",
      "AWS Managed Services"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Secrets Manager almacena, administra y rota automáticamente credenciales de bases de datos según un calendario programado con mínima carga operativa."
  },
  {
    "id": 138,
    "question": "¿Qué servicio o función de AWS se puede utilizar para crear una conexión privada entre una carga de trabajo local (on-premises) y una carga de trabajo en la nube de AWS?",
    "options": [
      "Amazon Route 53",
      "Amazon Macie",
      "AWS Direct Connect",
      "AWS PrivateLink"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Direct Connect establece una conexión de red privada y dedicada entre un centro de datos local y AWS sin pasar por Internet público."
  },
  {
    "id": 139,
    "question": "¿Qué servicio de AWS se utiliza para proporcionar cifrado para Amazon EBS?",
    "options": [
      "AWS Certificate Manager",
      "AWS Systems Manager",
      "AWS KMS",
      "AWS Config"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Key Management Service (AWS KMS) permite crear y administrar claves criptográficas integradas de forma nativa para cifrar volúmenes de Amazon EBS."
  },
  {
    "id": 140,
    "question": "Una empresa desea administrar sus recursos en la nube de AWS a través de una interfaz web. ¿Qué servicio de AWS cumplirá con este requisito?",
    "options": [
      "AWS Management Console",
      "AWS CLI",
      "AWS SDK",
      "AWS Cloud9"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Management Console es la interfaz gráfica web oficial para acceder y administrar todos los servicios y recursos de AWS."
  },
  {
    "id": 141,
    "question": "¿Cuáles de las siguientes opciones son ventajas de la nube de AWS?",
    "options": [
      "Cambiar gastos variables por gastos de capital",
      "Altas economías de escala",
      "Desplegar globalmente en minutos",
      "Centrarse en administrar la infraestructura de hardware",
      "Sobreaprovisionar para garantizar la capacidad"
    ],
    "correct": [
      1,
      2
    ],
    "multiple": true,
    "explanation": "Las ventajas clave de AWS incluyen beneficiarse de grandes economías de escala y la capacidad de desplegar aplicaciones globalmente en cuestión de minutos."
  },
  {
    "id": 142,
    "question": "¿Qué beneficio de la nube de AWS se demuestra por la capacidad de una arquitectura para resistir fallos con un tiempo de inactividad mínimo?",
    "options": [
      "Agilidad",
      "Elasticidad",
      "Escalabilidad",
      "Alta disponibilidad"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "La Alta Disponibilidad (High Availability) se refiere a la capacidad de un sistema de permanecer operativo y accesible ante fallos con mínimo tiempo de inactividad."
  },
  {
    "id": 143,
    "question": "Un desarrollador necesita mantener la infraestructura de un entorno de desarrollo y la de un entorno de producción de forma repetible. ¿Qué servicio de AWS debería utilizar?",
    "options": [
      "AWS Ground Station",
      "AWS Shield",
      "AWS IoT Device Defender",
      "AWS CloudFormation"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS CloudFormation utiliza plantillas de infraestructura como código para aprovisionar entornos consistentes y repetibles en desarrollo y producción."
  },
  {
    "id": 144,
    "question": "¿Qué tarea es responsabilidad del cliente según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Mantener la seguridad de la nube de AWS.",
      "Configurar firewalls y redes.",
      "Aplicar parches al sistema operativo de las instancias de Amazon RDS.",
      "Implementar controles físicos y ambientales."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "El cliente es responsable de la seguridad EN la nube, lo que incluye configurar firewalls (Security Groups, NACLs) y reglas de red."
  },
  {
    "id": 145,
    "question": "¿Qué servicio de AWS ayuda a ofrecer aplicaciones de alta disponibilidad con conmutación por error (failover) rápida para arquitecturas multirregión y Multi-AZ?",
    "options": [
      "AWS WAF",
      "AWS Global Accelerator",
      "AWS Shield",
      "AWS Direct Connect"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Global Accelerator proporciona direcciones IP estáticas y enruta el tráfico a través de la red global de AWS hacia el endpoint saludable más cercano con failover rápido."
  },
  {
    "id": 146,
    "question": "Una empresa tiene un conjunto de aplicaciones de comercio electrónico que necesitan enviarse mensajes entre sí. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Auto Scaling",
      "Elastic Load Balancing",
      "Amazon Simple Queue Service (Amazon SQS)",
      "Amazon Kinesis Data Streams"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon SQS es un servicio de colas de mensajes completamente administrado que permite desacoplar aplicaciones y comunicarse de forma asíncrona."
  },
  {
    "id": 147,
    "question": "¿Cuáles son los beneficios de la facturación consolidada (consolidated billing) para los servicios en la nube de AWS?",
    "options": [
      "Descuentos por volumen",
      "Una tarifa adicional mínima por uso",
      "Una sola factura para múltiples cuentas",
      "Opciones de pago a plazos",
      "Creación de presupuestos personalizados de costos y uso"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "La facturación consolidada combina el consumo de todas las cuentas en una sola factura y agrega el uso para acceder a descuentos por volumen."
  },
  {
    "id": 148,
    "question": "Un usuario desea revisar todos los buckets de Amazon S3 con listas de control de acceso (ACL) y políticas de bucket en la consola de S3. ¿Qué servicio o recurso de AWS cumplirá con este requisito?",
    "options": [
      "S3 Multi-Region Access Points",
      "S3 Storage Lens",
      "AWS IAM Identity Center (AWS Single Sign-On)",
      "Access Analyzer for S3"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Access Analyzer for S3 revisa las ACL y políticas de buckets de S3 para identificar buckets con acceso público o compartido externamente."
  },
  {
    "id": 149,
    "question": "¿Cuál es el mejor recurso para que un usuario encuentre información relacionada con el cumplimiento e informes sobre AWS?",
    "options": [
      "AWS Artifact",
      "AWS Marketplace",
      "Amazon Inspector",
      "AWS Support"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Artifact es el portal de autoservicio para descargar informes de cumplimiento (SOC, PCI, ISO) y acuerdos de AWS."
  },
  {
    "id": 150,
    "question": "¿Qué servicio de AWS permite a las empresas desplegar contenido de aplicaciones cerca de los usuarios finales?",
    "options": [
      "Amazon CloudFront",
      "AWS Auto Scaling",
      "AWS AppSync",
      "Amazon Route 53"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon CloudFront almacena contenido en caché en ubicaciones periféricas (edge locations) alrededor del mundo para entregarlo cerca de los usuarios finales con baja latencia."
  },
  {
    "id": 151,
    "question": "¿Qué servicio o función de AWS mejora el rendimiento de la red enviando el tráfico a través de la infraestructura de red mundial de AWS?",
    "options": [
      "Tabla de enrutamiento (Route table)",
      "AWS Transit Gateway",
      "AWS Global Accelerator",
      "Amazon VPC"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Global Accelerator enruta el tráfico de los usuarios a través de la red troncal global de AWS para reducir la latencia y evitar congestiones en Internet."
  },
  {
    "id": 152,
    "question": "¿Qué servicio de AWS proporciona almacenamiento de objetos altamente duradero?",
    "options": [
      "Amazon S3",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon Elastic Block Store (Amazon EBS)",
      "Amazon FSx"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon S3 proporciona almacenamiento de objetos diseñado para ofrecer una durabilidad del 99.999999999% (11 nueves) replicando datos en múltiples instalaciones."
  },
  {
    "id": 153,
    "question": "¿Qué responsabilidad pertenece al cliente cuando una empresa aloja sus bases de datos en instancias de Amazon EC2? (Nota: según el modelo IaaS en EC2, el cliente instala y gestiona el SO y la BD; en el banco original se destaca la instalación del sistema operativo).",
    "options": [
      "Copias de seguridad de la base de datos",
      "Parches del software de base de datos",
      "Parches del sistema operativo",
      "Instalaciones del sistema operativo"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Cuando se alojan bases de datos en EC2 (IaaS), AWS gestiona el hardware y la virtualización, mientras que el sistema operativo (instalación/parches) y la base de datos recaen en la gestión del entorno del cliente."
  },
  {
    "id": 154,
    "question": "¿Cuáles de las siguientes opciones son ventajas de migrar a la nube de AWS?",
    "options": [
      "La capacidad de transferir toda la responsabilidad de seguridad a AWS.",
      "La capacidad de utilizar el modelo de pago por uso.",
      "La capacidad de tener control total sobre la infraestructura física.",
      "No tener que adivinar qué capacidad se requerirá.",
      "No tener que preocuparse más por los controles de acceso de usuarios."
    ],
    "correct": [
      1,
      3
    ],
    "multiple": true,
    "explanation": "Migrar a AWS permite usar el modelo de pago por uso (pay-as-you-go) y dejar de adivinar la capacidad gracias a la escalabilidad elástica bajo demanda."
  },
  {
    "id": 155,
    "question": "¿Qué servicio de AWS es un servicio de almacenamiento en la nube híbrida que brinda a los usuarios locales acceso a un almacenamiento en la nube prácticamente ilimitado?",
    "options": [
      "AWS DataSync",
      "Amazon S3 Glacier",
      "AWS Storage Gateway",
      "Amazon Elastic Block Store (Amazon EBS)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Storage Gateway conecta aplicaciones locales con el almacenamiento en la nube de AWS, ofreciendo almacenamiento híbrido con caché local."
  },
  {
    "id": 156,
    "question": "Una empresa planea migrar a AWS y desea crear estimaciones de costos para sus casos de uso en AWS. ¿Qué servicio o herramienta puede utilizar?",
    "options": [
      "AWS Pricing Calculator",
      "Amazon CloudWatch",
      "AWS Cost Explorer",
      "AWS Budgets"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Pricing Calculator permite estimar los costos futuros de los servicios de AWS antes de aprovisionar la infraestructura."
  },
  {
    "id": 157,
    "question": "¿Qué herramienta debería utilizar un desarrollador para integrar funcionalidades de los servicios de AWS directamente en una aplicación?",
    "options": [
      "AWS Software Development Kit (AWS SDK)",
      "AWS CodeDeploy",
      "AWS Lambda",
      "AWS Batch"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Los AWS SDKs proporcionan bibliotecas específicas por lenguaje de programación para invocar APIs de servicios de AWS directamente desde el código de la aplicación."
  },
  {
    "id": 158,
    "question": "¿Cuál de las siguientes opciones es un principio de diseño recomendado del AWS Well-Architected Framework?",
    "options": [
      "Reducir el tiempo de inactividad haciendo cambios en la infraestructura con poca frecuencia y en grandes incrementos.",
      "Invertir tiempo en configurar la infraestructura manualmente.",
      "Aprender a mejorar a partir de los fallos operativos.",
      "Usar un diseño de aplicación monolítico para la centralización."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Aprender de los fallos operativos (Learn from all operational failures) es un principio clave del pilar de Excelencia Operativa del Well-Architected Framework."
  },
  {
    "id": 159,
    "question": "Usar AWS Identity and Access Management (IAM) para otorgar acceso únicamente a los recursos necesarios para realizar una tarea es un concepto conocido como:",
    "options": [
      "acceso restringido.",
      "acceso según necesidad.",
      "acceso de privilegio mínimo (least privilege).",
      "acceso por token."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El principio de privilegio mínimo (least privilege) consiste en conceder solo los permisos estrictamente necesarios para realizar una tarea."
  },
  {
    "id": 160,
    "question": "¿Qué servicio o herramienta de AWS se puede utilizar para configurar un firewall que controle el tráfico entrante y saliente de una subred de Amazon VPC?",
    "options": [
      "Grupo de seguridad (Security group)",
      "AWS WAF",
      "AWS Firewall Manager",
      "ACL de red (Network ACL)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Las Network ACLs (NACLs) actúan como firewalls sin estado a nivel de subred, controlando el tráfico entrante y saliente con reglas de permiso y denegación."
  },
  {
    "id": 161,
    "question": "Una empresa desea operar un almacén de datos (data warehouse) para analizar información sin administrar la infraestructura subyacente. ¿Qué servicio de AWS cumplirá con este requisito?",
    "options": [
      "Amazon Aurora",
      "Amazon Redshift Serverless",
      "AWS Lambda",
      "Amazon RDS"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Redshift Serverless aprovisiona y escala automáticamente la capacidad de cómputo del data warehouse sin que el usuario tenga que administrar clústeres."
  },
  {
    "id": 162,
    "question": "¿Cómo ayuda la computación en la nube de AWS a las empresas a reducir costos?",
    "options": [
      "AWS cobra los mismos precios por los servicios en todas las regiones de AWS.",
      "AWS permite ajustar la capacidad bajo demanda.",
      "AWS ofrece descuentos para instancias EC2 que permanecen inactivas por más de 1 semana.",
      "AWS no cobra por los datos enviados desde la nube de AWS a Internet.",
      "AWS elimina muchos de los costos de construir y mantener centros de datos locales."
    ],
    "correct": [
      1,
      4
    ],
    "multiple": true,
    "explanation": "AWS reduce costos al permitir ajustar la capacidad bajo demanda (evitando sobreaprovisionamiento) y al eliminar gastos de construcción y mantenimiento de centros de datos físicos."
  },
  {
    "id": 163,
    "question": "Una empresa desea otorgar a usuarios de una cuenta de AWS acceso a recursos en otra cuenta de AWS. Los usuarios actualmente no tienen permiso. ¿Qué servicio o recurso de AWS cumplirá con este requisito?",
    "options": [
      "Grupo de IAM (IAM group)",
      "Rol de IAM (IAM role)",
      "Etiqueta de IAM (IAM tag)",
      "IAM Access Analyzer"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Los roles de IAM son el mecanismo recomendado para delegar acceso seguro entre cuentas de AWS (cross-account access) mediante credenciales temporales."
  },
  {
    "id": 164,
    "question": "¿Qué tarea es responsabilidad de AWS al utilizar los servicios de AWS?",
    "options": [
      "Gestión de permisos de usuarios de IAM",
      "Creación de reglas de grupos de seguridad para acceso saliente",
      "Mantenimiento de controles físicos y ambientales",
      "Aplicación de parches al sistema operativo de Amazon EC2"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS es responsable de la seguridad DE la nube, lo que incluye el mantenimiento de controles físicos y ambientales (energía, refrigeración, acceso físico) en sus centros de datos."
  },
  {
    "id": 165,
    "question": "Una empresa desea automatizar el despliegue de infraestructura mediante infraestructura como código (IaC) y escalar pilas de producción para desplegarlas en múltiples regiones de AWS. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "Amazon CloudWatch",
      "AWS Config",
      "AWS Trusted Advisor",
      "AWS CloudFormation"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS CloudFormation permite definir infraestructura como código mediante plantillas reutilizables y desplegar pilas (StackSets) en múltiples regiones de AWS."
  },
  {
    "id": 166,
    "question": "¿Qué opción es una capacidad de la perspectiva de Plataforma (Platform) del AWS Cloud Adoption Framework (AWS CAF)?",
    "options": [
      "Arquitectura de datos",
      "Protección de datos",
      "Gobernanza de datos",
      "Ciencia de datos"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "La Arquitectura de datos (Data architecture) es una capacidad fundamental de la perspectiva de Plataforma del AWS CAF."
  },
  {
    "id": 167,
    "question": "Una empresa ejecuta una carga de trabajo en la nube de AWS. ¿Qué buena práctica de AWS garantiza la arquitectura MÁS rentable para la carga de trabajo?",
    "options": [
      "Acoplamiento débil (Loose coupling)",
      "Ajuste de tamaño (Rightsizing)",
      "Almacenamiento en caché (Caching)",
      "Redundancia"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "El Rightsizing consiste en seleccionar el tipo y tamaño óptimo de recursos para las necesidades reales de la carga de trabajo, evitando pagar por capacidad no utilizada."
  },
  {
    "id": 168,
    "question": "Una empresa utiliza un servicio de terceros para respaldar 10 TB de datos en una biblioteca de cintas. El servidor de respaldo local se está quedando sin espacio y la empresa desea usar AWS sin cambiar sus flujos de trabajo de respaldo existentes. ¿Qué servicio debería usar?",
    "options": [
      "Amazon Elastic Block Store (Amazon EBS)",
      "AWS Storage Gateway",
      "Amazon Elastic Container Service (Amazon ECS)",
      "AWS Lambda"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Storage Gateway (en su modalidad Tape Gateway) proporciona una biblioteca de cintas virtuales en la nube compatible con los flujos de respaldo existentes."
  },
  {
    "id": 169,
    "question": "¿Qué herramienta de AWS permite a los usuarios planificar su uso de servicios, costos y reservas de instancias, además de configurar alertas personalizadas cuando se superan los umbrales establecidos?",
    "options": [
      "Cost Explorer",
      "AWS Budgets",
      "AWS Cost and Usage Report",
      "Informes de instancias reservadas"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Budgets permite definir presupuestos personalizados de costos, uso y reservas, enviando alertas cuando se superan o se proyecta superar los umbrales."
  },
  {
    "id": 170,
    "question": "¿Qué tareas son responsabilidad del cliente según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Establecer la infraestructura global.",
      "Realizar el cifrado de datos en el lado del cliente.",
      "Configurar credenciales de IAM.",
      "Asegurar las ubicaciones periféricas (edge locations).",
      "Aplicar parches a instancias de bases de datos Amazon RDS."
    ],
    "correct": [
      1,
      2
    ],
    "multiple": true,
    "explanation": "El cliente es responsable del cifrado de datos del lado del cliente y de configurar y administrar las credenciales y permisos de IAM."
  },
  {
    "id": 171,
    "question": "Un desarrollador ha sido contratado por una gran empresa y necesita credenciales de AWS. ¿Qué mejores prácticas de seguridad deben seguirse?",
    "options": [
      "Otorgar al desarrollador acceso únicamente a los recursos de AWS necesarios para realizar su trabajo.",
      "Compartir las credenciales del usuario raíz de la cuenta de AWS con el desarrollador.",
      "Agregar al desarrollador al grupo de administradores en AWS IAM.",
      "Configurar una política de contraseñas que impida cambiar la contraseña del desarrollador.",
      "Asegurarse de que la política de contraseñas de la cuenta requiera una longitud mínima."
    ],
    "correct": [
      0,
      4
    ],
    "multiple": true,
    "explanation": "Aplicar el principio de privilegio mínimo y exigir una política de contraseñas robusta (con longitud mínima) son mejores prácticas fundamentales de seguridad en IAM."
  },
  {
    "id": 172,
    "question": "Una empresa tiene múltiples cuentas de AWS con cargas de trabajo de cómputo que no pueden interrumpirse y desea obtener descuentos de facturación basados en su uso total de servicios de AWS. ¿Qué función u opción cumplirá con estos requisitos?",
    "options": [
      "Etiquetado de recursos (Resource tagging)",
      "Facturación consolidada (Consolidated billing)",
      "Precios de pago por uso",
      "Instancias Spot (Spot Instances)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La facturación consolidada (de AWS Organizations) agrega el consumo de todas las cuentas vinculadas para calificar a descuentos por volumen sin interrumpir las cargas de trabajo."
  },
  {
    "id": 173,
    "question": "Un usuario desea permitir que las aplicaciones que se ejecutan en una instancia de Amazon EC2 realicen llamadas seguras a otros servicios de AWS. ¿Qué servicio o función debe utilizar?",
    "options": [
      "Grupos de seguridad (Security groups)",
      "AWS Firewall Manager",
      "Roles de IAM (IAM roles)",
      "Claves SSH de usuario de IAM"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Los roles de IAM permiten que las instancias EC2 obtengan credenciales temporales para invocar otros servicios de AWS de manera segura."
  },
  {
    "id": 174,
    "question": "Una empresa desea un servidor de archivos Windows completamente administrado para sus aplicaciones basadas en Windows. ¿Qué servicio de AWS cumplirá con este requisito?",
    "options": [
      "Amazon FSx",
      "Amazon Elastic Kubernetes Service (Amazon EKS)",
      "Amazon Elastic Container Service (Amazon ECS)",
      "Amazon EMR"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon FSx (específicamente Amazon FSx for Windows File Server) ofrece almacenamiento de archivos Windows completamente administrado con soporte SMB e integración con Active Directory."
  },
  {
    "id": 175,
    "question": "Una empresa desea migrar su carga de trabajo NFS local (on-premises) a AWS. ¿Qué tipo de AWS Storage Gateway debe utilizar?",
    "options": [
      "Tape Gateway",
      "Volume Gateway",
      "Amazon FSx File Gateway",
      "Amazon S3 File Gateway"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon S3 File Gateway permite a las aplicaciones locales acceder a objetos almacenados en Amazon S3 mediante protocolos estándar de archivos como NFS y SMB."
  },
  {
    "id": 176,
    "question": "Una empresa necesita rastrear la actividad en sus cuentas de AWS y saber cuándo se realiza una llamada a la API contra sus recursos de AWS. ¿Qué herramienta o servicio puede utilizar?",
    "options": [
      "Amazon CloudWatch",
      "Amazon Inspector",
      "AWS CloudTrail",
      "AWS IAM"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra todas las llamadas a la API realizadas en la cuenta de AWS, incluyendo quién la realizó, cuándo y qué recursos se vieron afectados."
  },
  {
    "id": 177,
    "question": "Una empresa tiene una aplicación ininterrumpible en instancias de Amazon EC2 que procesa constantemente una cola de Amazon SQS y se espera que crezca durante años. ¿Cuál es el modelo de compra de EC2 más rentable?",
    "options": [
      "Instancias Spot (Spot Instances)",
      "Instancias bajo demanda (On-Demand Instances)",
      "Savings Plans",
      "Hosts dedicados (Dedicated Hosts)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Savings Plans ofrece tarifas con descuento a cambio de un compromiso de uso constante durante 1 o 3 años, ideal para cargas de trabajo ininterrumpibles a largo plazo."
  },
  {
    "id": 178,
    "question": "Una empresa desea un servicio de AWS que proporcione recomendaciones de productos basadas en los datos de sus clientes. ¿Qué servicio de AWS cumplirá con este requisito?",
    "options": [
      "Amazon Polly",
      "Amazon Personalize",
      "Amazon Comprehend",
      "Amazon Rekognition"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Personalize es un servicio de Machine Learning diseñado específicamente para generar recomendaciones personalizadas de productos en tiempo real."
  },
  {
    "id": 179,
    "question": "Una empresa está planificando su migración a la nube de AWS y está identificando sus brechas de capacidades usando las perspectivas del AWS Cloud Adoption Framework (AWS CAF). ¿Qué fase del recorrido de transformación incluye estas actividades?",
    "options": [
      "Envision (Visualizar)",
      "Align (Alinear)",
      "Scale (Escalar)",
      "Launch (Lanzar)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La fase Align (Alinear) del AWS CAF se centra en identificar brechas de capacidades a través de las seis perspectivas y definir estrategias para abordarlas."
  },
  {
    "id": 180,
    "question": "Una empresa de redes sociales desea proteger su aplicación web contra exploits web comunes como inyecciones SQL y cross-site scripting (XSS). ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "Amazon Inspector",
      "AWS WAF",
      "Amazon GuardDuty",
      "Amazon CloudWatch"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS WAF es un firewall de aplicaciones web (capa 7) que filtra y bloquea ataques como inyección SQL y XSS."
  },
  {
    "id": 181,
    "question": "¿Qué servicio completamente administrado de AWS ayuda con la creación, prueba y gestión de imágenes personalizadas de Amazon EC2?",
    "options": [
      "EC2 Image Builder",
      "Amazon Machine Image (AMI)",
      "AWS Launch Wizard",
      "AWS Elastic Beanstalk"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "EC2 Image Builder automatiza la creación, prueba, actualización y distribución de imágenes personalizadas (AMIs) de servidores."
  },
  {
    "id": 182,
    "question": "Una empresa desea un proceso automatizado para escanear continuamente sus instancias de Amazon EC2 en busca de vulnerabilidades de software. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "Amazon GuardDuty",
      "Amazon Inspector",
      "Amazon Detective",
      "Amazon Cognito"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Inspector escanea automáticamente y de forma continua instancias EC2, contenedores y funciones Lambda en busca de vulnerabilidades de software."
  },
  {
    "id": 183,
    "question": "Una empresa necesita realizar un procesamiento de datos una vez a la semana que normalmente tarda unas 5 horas en completarse. ¿Qué servicio de AWS debería usar para esta carga de trabajo?",
    "options": [
      "AWS Lambda",
      "Amazon EC2",
      "AWS CodeDeploy",
      "AWS Wavelength"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon EC2 es ideal para procesos de larga duración (5 horas), mientras que AWS Lambda tiene un límite máximo de ejecución de 15 minutos."
  },
  {
    "id": 184,
    "question": "¿Qué servicio o función de AWS proporciona información de registro (logs) del tráfico entrante y saliente en las interfaces de red de una VPC?",
    "options": [
      "Amazon CloudWatch Logs",
      "AWS CloudTrail",
      "VPC Flow Logs",
      "AWS Identity and Access Management (IAM)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "VPC Flow Logs captura información detallada sobre el tráfico IP entrante y saliente en las interfaces de red de una VPC, subred o instancia."
  },
  {
    "id": 185,
    "question": "Una empresa desea diseñar un sistema de almacenamiento centralizado para administrar los datos de configuración y contraseñas de sus aplicaciones críticas de la manera MÁS rentable. ¿Qué servicio o capacidad de AWS cumplirá con estos requisitos?",
    "options": [
      "AWS Systems Manager Parameter Store",
      "AWS Secrets Manager",
      "AWS Config",
      "Amazon S3"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Systems Manager Parameter Store ofrece almacenamiento jerárquico seguro para datos de configuración y contraseñas con un nivel estándar gratuito, siendo la opción más rentable."
  },
  {
    "id": 186,
    "question": "Una empresa planea desplegar contenedores en AWS y desea tener control total sobre los recursos de cómputo que alojan los contenedores. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "Amazon Elastic Kubernetes Service (Amazon EKS)",
      "AWS Fargate",
      "Amazon EC2",
      "Amazon Elastic Container Service (Amazon ECS)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon ECS (usando el tipo de lanzamiento EC2) permite orquestar contenedores manteniendo control total sobre las instancias EC2 subyacentes."
  },
  {
    "id": 187,
    "question": "¿Qué servicio o función de AWS permite a los usuarios crear nuevas cuentas de AWS, agrupar múltiples cuentas para organizar flujos de trabajo y aplicar políticas a grupos de cuentas?",
    "options": [
      "AWS Identity and Access Management (IAM)",
      "AWS Trusted Advisor",
      "AWS CloudFormation",
      "AWS Organizations"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Organizations permite crear cuentas, organizarlas en Unidades Organizativas (OUs) y aplicar Políticas de Control de Servicios (SCPs) de forma centralizada."
  },
  {
    "id": 188,
    "question": "Una empresa desea almacenar y recuperar archivos en Amazon S3 para sus aplicaciones locales existentes utilizando protocolos de sistema de archivos estándar de la industria. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "AWS DataSync",
      "AWS Snowball Edge",
      "Amazon S3 File Gateway",
      "AWS Transfer Family"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon S3 File Gateway expone buckets de S3 como recursos compartidos mediante protocolos estándar como NFS y SMB con caché local."
  },
  {
    "id": 189,
    "question": "Una empresa desea bloquear ataques de inyección SQL. ¿Qué servicio o función de AWS debería utilizar?",
    "options": [
      "AWS WAF",
      "ACL de red (Network ACLs)",
      "Grupos de seguridad (Security groups)",
      "AWS Certificate Manager (ACM)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS WAF filtra el tráfico HTTP/HTTPS en capa 7 mediante reglas diseñadas para bloquear ataques como inyección SQL y XSS."
  },
  {
    "id": 190,
    "question": "Una empresa desea una herramienta unificada que proporcione un método consistente para interactuar con los servicios de AWS. ¿Qué servicio o herramienta cumplirá con este requisito?",
    "options": [
      "AWS CLI",
      "Amazon Elastic Container Service (Amazon ECS)",
      "AWS Cloud9",
      "AWS Virtual Private Network (AWS VPN)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "La AWS CLI (Command Line Interface) es una herramienta unificada para administrar múltiples servicios de AWS y automatizar tareas mediante comandos."
  },
  {
    "id": 191,
    "question": "Una empresa necesita evaluar su entorno de AWS y recibir recomendaciones de mejores prácticas en cinco categorías: costos, rendimiento, límites de servicio, tolerancia a fallos y seguridad. ¿Qué servicio de AWS puede utilizar?",
    "options": [
      "AWS Shield",
      "AWS WAF",
      "AWS Trusted Advisor",
      "AWS Service Catalog"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Trusted Advisor inspecciona el entorno de AWS y proporciona recomendaciones en tiempo real en esas cinco categorías clave."
  },
  {
    "id": 192,
    "question": "¿Qué perspectiva del AWS Cloud Adoption Framework (AWS CAF) incluye capacidades para la gestión de configuración y la gestión de parches?",
    "options": [
      "Plataforma (Platform)",
      "Operaciones (Operations)",
      "Seguridad (Security)",
      "Gobernanza (Governance)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La perspectiva de Operaciones (Operations) del AWS CAF abarca la gestión diaria de cargas de trabajo, incluyendo gestión de configuración y de parches."
  },
  {
    "id": 193,
    "question": "Una empresa tiene una carga de trabajo de cómputo constante, predecible e ininterrumpible. ¿Qué opciones de compra de instancias de Amazon EC2 cumplen estos requisitos de la manera MÁS rentable?",
    "options": [
      "Instancias bajo demanda (On-Demand Instances)",
      "Instancias reservadas (Reserved Instances)",
      "Instancias Spot (Spot Instances)",
      "Savings Plans",
      "Hosts dedicados (Dedicated Hosts)"
    ],
    "correct": [
      1,
      3
    ],
    "multiple": true,
    "explanation": "Reserved Instances y Savings Plans ofrecen descuentos significativos para cargas de trabajo constantes, predecibles e ininterrumpibles."
  },
  {
    "id": 194,
    "question": "¿Qué modelo de precios de Amazon EC2 es el MÁS rentable para una carga de trabajo ininterrumpible que se ejecuta una vez al año durante 24 horas?",
    "options": [
      "Instancias bajo demanda (On-Demand Instances)",
      "Instancias reservadas (Reserved Instances)",
      "Instancias Spot (Spot Instances)",
      "Instancias dedicadas (Dedicated Instances)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las On-Demand Instances permiten pagar únicamente por las 24 horas de ejecución sin compromisos a largo plazo ni riesgo de interrupción."
  },
  {
    "id": 195,
    "question": "¿Qué opción es una responsabilidad compartida entre AWS y sus clientes según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Configuración de sistemas operativos de instancias Amazon EC2",
      "Cifrado del lado del servidor del sistema de archivos de aplicaciones",
      "Gestión de parches (Patch management)",
      "Seguridad de la infraestructura física"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "La gestión de parches es un control compartido: AWS aplica parches a la infraestructura y servicios administrados, mientras que el cliente aplica parches a sus sistemas operativos invitados y aplicaciones."
  },
  {
    "id": 196,
    "question": "Una empresa desea migrar sus cargas de trabajo locales a la nube de AWS y separarlas para asignar costos (chargeback) a diferentes departamentos. ¿Qué servicios o funciones de AWS cumplirán con estos requisitos?",
    "options": [
      "Grupos de colocación (Placement groups)",
      "Facturación consolidada (Consolidated billing)",
      "Ubicaciones periféricas (Edge locations)",
      "AWS Config",
      "Múltiples cuentas de AWS"
    ],
    "correct": [
      1,
      4
    ],
    "multiple": true,
    "explanation": "Usar múltiples cuentas de AWS (una por departamento) junto con la facturación consolidada de AWS Organizations permite aislar recursos y asignar costos claramente."
  },
  {
    "id": 197,
    "question": "¿Qué tarea es responsabilidad de AWS según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Habilitar el cifrado en el lado del cliente para objetos almacenados en Amazon S3.",
      "Configurar políticas de seguridad de IAM para cumplir con el principio de privilegio mínimo.",
      "Aplicar parches al sistema operativo invitado en una instancia de Amazon EC2.",
      "Aplicar actualizaciones al hipervisor Nitro (Nitro Hypervisor)."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS administra y actualiza la capa de virtualización (incluido el Nitro Hypervisor), mientras que el cliente gestiona el SO invitado, IAM y el cifrado del lado del cliente."
  },
  {
    "id": 198,
    "question": "¿Qué opción es un beneficio de utilizar AWS para la computación en la nube?",
    "options": [
      "Cambiar gastos variables por gastos fijos",
      "Precios de pago por uso (Pay-as-you-go)",
      "Menor velocidad y agilidad",
      "Gastar dinero en operar y mantener centros de datos"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "El modelo de pago por uso permite pagar únicamente por los recursos consumidos, eliminando inversiones iniciales en hardware."
  },
  {
    "id": 199,
    "question": "¿Qué opción es una capacidad de la perspectiva de Negocio (Business) del AWS Cloud Adoption Framework (AWS CAF)?",
    "options": [
      "Evolución cultural",
      "Gestión de eventos",
      "Monetización de datos (Data monetization)",
      "Arquitectura de plataforma"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "La monetización de datos (Data monetization) pertenece a la perspectiva de Negocio del AWS CAF, orientada a generar valor comercial a partir de los datos."
  },
  {
    "id": 200,
    "question": "Una empresa está evaluando cambiar su plan AWS Business Support a AWS Enterprise Support. ¿Qué beneficio adicional recibirá con AWS Enterprise Support?",
    "options": [
      "Un conjunto completo de comprobaciones de AWS Trusted Advisor",
      "Acceso por teléfono, correo electrónico y chat a ingenieros de soporte 24/7",
      "Un gestor técnico de cuentas (TAM) designado para ayudar en el monitoreo y la optimización",
      "Una revisión consultiva y orientación arquitectónica para las aplicaciones de la empresa"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Enterprise Support incluye un Technical Account Manager (TAM) designado que brinda orientación proactiva, monitoreo y optimización."
  },
  {
    "id": 201,
    "question": "¿Qué modelo de precios interrumpirá una instancia de Amazon EC2 en ejecución si la capacidad deja de estar disponible temporalmente?",
    "options": [
      "Instancias bajo demanda (On-Demand Instances)",
      "Instancias reservadas estándar (Standard Reserved Instances)",
      "Instancias Spot (Spot Instances)",
      "Instancias reservadas convertibles (Convertible Reserved Instances)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las Spot Instances utilizan capacidad sobrante de EC2 y AWS puede reclamarlas con un aviso previo de 2 minutos si necesita la capacidad."
  },
  {
    "id": 202,
    "question": "¿Qué opciones son capacidades de la perspectiva de Seguridad (Security) del AWS Cloud Adoption Framework (AWS CAF)?",
    "options": [
      "Observabilidad",
      "Gestión de incidentes y problemas",
      "Respuesta a incidentes (Incident response)",
      "Protección de la infraestructura (Infrastructure protection)",
      "Disponibilidad y continuidad"
    ],
    "correct": [
      2,
      3
    ],
    "multiple": true,
    "explanation": "Respuesta a incidentes y Protección de la infraestructura son capacidades fundamentales de la perspectiva de Seguridad del AWS CAF."
  },
  {
    "id": 203,
    "question": "Una empresa desea ejecutar su carga de trabajo en instancias de Amazon EC2 de forma continua durante más de 1 año. ¿Qué opción ofrece una tarifa por hora con descuento en comparación con las instancias bajo demanda?",
    "options": [
      "Procesador AWS Graviton",
      "Hosts dedicados (Dedicated Hosts)",
      "EC2 Instance Savings Plans",
      "Instancias de Amazon EC2 Auto Scaling"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "EC2 Instance Savings Plans ofrece tarifas por hora con grandes descuentos frente a On-Demand a cambio de un compromiso de uso de 1 o 3 años."
  },
  {
    "id": 204,
    "question": "¿Qué característica de la nube de AWS ayuda a los usuarios a eliminar la capacidad de CPU infrautilizada?",
    "options": [
      "Agilidad",
      "Elasticidad",
      "Fiabilidad",
      "Durabilidad"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La elasticidad permite escalar automáticamente los recursos hacia arriba o hacia abajo según la demanda real, eliminando la capacidad ociosa."
  },
  {
    "id": 205,
    "question": "¿Qué servicios de AWS puede utilizar una empresa para lograr una arquitectura débilmente acoplada (loosely coupled)?",
    "options": [
      "Amazon WorkSpaces",
      "Amazon Simple Queue Service (Amazon SQS)",
      "Amazon Connect",
      "AWS Trusted Advisor",
      "AWS Step Functions"
    ],
    "correct": [
      1,
      4
    ],
    "multiple": true,
    "explanation": "Amazon SQS desacopla componentes mediante colas de mensajes asíncronas y AWS Step Functions orquesta flujos de trabajo sin servidor de forma modular."
  },
  {
    "id": 206,
    "question": "¿Qué servicio de la nube de AWS puede enviar alertas a los clientes si se superan los umbrales de gasto personalizados?",
    "options": [
      "AWS Budgets",
      "AWS Cost Explorer",
      "Etiquetas de asignación de costos de AWS",
      "AWS Organizations"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Budgets permite establecer umbrales de gasto y uso personalizados y recibir alertas por correo o SNS cuando se superan."
  },
  {
    "id": 207,
    "question": "Una empresa planea migrar a la nube de AWS y desea utilizar el AWS Cloud Adoption Framework (AWS CAF) para definir y rastrear los resultados empresariales. ¿Qué capacidad de la perspectiva de Gobernanza cumple con estos requisitos?",
    "options": [
      "Gestión de beneficios (Benefits management)",
      "Gestión de riesgos",
      "Gestión de la cartera de aplicaciones",
      "Gestión financiera en la nube"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Gestión de beneficios (Benefits management) en la perspectiva de Gobernanza del AWS CAF se enfoca en definir, medir y rastrear los resultados empresariales esperados."
  },
  {
    "id": 208,
    "question": "Una empresa necesita mover archivos de forma rápida y segura a largas distancias entre su cliente y un bucket de Amazon S3. ¿Qué función de S3 cumplirá con este requisito?",
    "options": [
      "S3 Versioning",
      "S3 Transfer Acceleration",
      "S3 ACLs",
      "S3 Intelligent-Tiering"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "S3 Transfer Acceleration utiliza las ubicaciones periféricas de Amazon CloudFront para acelerar transferencias de archivos a largas distancias hacia S3."
  },
  {
    "id": 209,
    "question": "Una empresa necesita ejecutar continuamente una carga de trabajo experimental en una instancia de Amazon EC2 y detener la instancia después de 12 horas. ¿Qué opción de compra es la MÁS rentable?",
    "options": [
      "Instancias bajo demanda (On-Demand Instances)",
      "Instancias reservadas (Reserved Instances)",
      "Instancias Spot (Spot Instances)",
      "Instancias dedicadas (Dedicated Instances)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las On-Demand Instances permiten ejecutar la carga continuamente durante 12 horas sin riesgo de interrupción y sin compromisos a largo plazo."
  },
  {
    "id": 210,
    "question": "¿Qué fase del recorrido de transformación en la nube del AWS Cloud Adoption Framework (AWS CAF) se centra en demostrar cómo la nube ayuda a acelerar los resultados empresariales?",
    "options": [
      "Scale (Escalar)",
      "Envision (Visualizar)",
      "Align (Alinear)",
      "Launch (Lanzar)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La fase Envision (Visualizar) del AWS CAF ayuda a definir la visión de la nube y demostrar cómo acelerará los resultados del negocio."
  },
  {
    "id": 211,
    "question": "¿Qué opción es responsabilidad del cliente según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Mantenimiento del hardware subyacente de las instancias de Amazon EC2",
      "Seguridad de los datos de las aplicaciones",
      "Seguridad física de los centros de datos",
      "Mantenimiento de los componentes de VPC"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "El cliente es responsable de la seguridad EN la nube, lo que incluye la protección, cifrado y control de acceso de los datos de sus aplicaciones."
  },
  {
    "id": 212,
    "question": "Una empresa desea que sus instancias de Amazon EC2 operen en un entorno de alta disponibilidad, incluso si ocurre un desastre natural en un área geográfica específica. ¿Qué enfoque logrará este objetivo?",
    "options": [
      "Usar instancias EC2 en múltiples regiones de AWS (AWS Regions).",
      "Usar instancias EC2 en múltiples ubicaciones de Amazon CloudFront.",
      "Usar instancias EC2 en múltiples ubicaciones periféricas (edge locations).",
      "Usar instancias EC2 en AWS Local Zones."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Desplegar instancias EC2 en múltiples regiones geográficamente aisladas de AWS protege la aplicación frente a desastres naturales regionales."
  },
  {
    "id": 213,
    "question": "Una empresa desea modernizar y convertir una aplicación monolítica en microservicios al moverla a AWS. ¿Qué estrategia de migración debería utilizar?",
    "options": [
      "Rehost (Realojamiento)",
      "Replatform (Replatformización)",
      "Repurchase (Recompra)",
      "Refactor (Refactorización)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Refactor (refactorizar/rearquitecturar) implica rediseñar y reescribir la aplicación para aprovechar arquitecturas nativas de la nube como microservicios."
  },
  {
    "id": 214,
    "question": "Un administrador de sistemas creó un nuevo usuario de IAM para un desarrollador y le asignó una clave de acceso (access key) en lugar de un nombre de usuario y contraseña. ¿Para qué se utiliza la clave de acceso?",
    "options": [
      "Para acceder a la cuenta de AWS como usuario raíz",
      "Para acceder a la cuenta de AWS a través de la AWS Management Console",
      "Para acceder a la cuenta de AWS a través de una interfaz de línea de comandos (CLI)",
      "Para acceder a todas las cuentas de AWS de una empresa"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las claves de acceso de IAM se utilizan para el acceso programático a AWS mediante la AWS CLI, SDKs y llamadas directas a APIs."
  },
  {
    "id": 215,
    "question": "¿Qué opción es un entorno que consta de uno o más centros de datos?",
    "options": [
      "Amazon CloudFront",
      "Zona de disponibilidad (Availability Zone)",
      "VPC",
      "AWS Outposts"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Una Availability Zone (AZ) consta de uno o más centros de datos físicos independientes con energía, redes y conectividad redundantes."
  },
  {
    "id": 216,
    "question": "Una empresa está trasladando un centro de datos local a la nube de AWS y debe migrar 50 petabytes de datos de almacenamiento de archivos con la menor carga operativa posible. ¿Qué servicio o recurso debe utilizar?",
    "options": [
      "AWS Snowmobile",
      "AWS Snowball Edge",
      "AWS Data Exchange",
      "AWS Database Migration Service (AWS DMS)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Snowmobile está diseñado para transferencias físicas masivas de datos a escala de exabytes (hasta 100 PB por unidad), ideal para migrar 50 PB."
  },
  {
    "id": 217,
    "question": "Una empresa tiene una aplicación con altos requisitos de hardware a la que deben acceder estudiantes que utilizan portátiles ligeros y económicos. ¿Qué servicio de AWS ayudará a desplegar la aplicación sin invertir en hardware cliente de gama alta?",
    "options": [
      "Amazon AppStream 2.0",
      "AWS AppSync",
      "Amazon WorkLink",
      "AWS Elastic Beanstalk"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon AppStream 2.0 transmite aplicaciones de escritorio desde AWS a cualquier navegador web, ejecutando el procesamiento pesado en la nube."
  },
  {
    "id": 218,
    "question": "Una empresa desea consultar los registros (logs) de sus servidores para obtener información sobre las experiencias de sus clientes. ¿Qué servicio de AWS almacenará estos datos de la manera MÁS rentable?",
    "options": [
      "Amazon Aurora",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon Elastic Block Store (Amazon EBS)",
      "Amazon S3"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon S3 es el almacenamiento más rentable para grandes volúmenes de archivos de registro no estructurados y puede consultarse directamente con Amazon Athena."
  },
  {
    "id": 219,
    "question": "¿Cuál de las siguientes opciones es un principio de diseño recomendado para la arquitectura en la nube de AWS?",
    "options": [
      "Diseñar componentes fuertemente acoplados.",
      "Construir un único componente de aplicación que maneje toda la funcionalidad.",
      "Realizar grandes cambios en menos iteraciones para reducir la probabilidad de fallos.",
      "Evitar la arquitectura monolítica segmentando las cargas de trabajo."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Segmentar las cargas de trabajo (por ejemplo, en microservicios débilmente acoplados) mejora la escalabilidad, el aislamiento de fallos y la agilidad."
  },
  {
    "id": 220,
    "question": "¿Qué servicio de AWS ayuda a los usuarios a auditar la actividad de API en toda su cuenta de AWS?",
    "options": [
      "AWS CloudTrail",
      "Amazon Inspector",
      "AWS WAF",
      "AWS Config"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra y proporciona un historial auditable de todas las llamadas a la API realizadas en la cuenta de AWS."
  },
  {
    "id": 221,
    "question": "¿Qué tarea es responsabilidad del cliente según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Gestión de los sistemas operativos invitados",
      "Mantenimiento de la configuración de dispositivos de infraestructura",
      "Gestión de los sistemas operativos anfitriones (host) y virtualización",
      "Mantenimiento del software que opera las Zonas de Disponibilidad"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "El cliente es responsable de gestionar, configurar y aplicar parches a los sistemas operativos invitados en sus instancias EC2."
  },
  {
    "id": 222,
    "question": "Una empresa desea agregar y eliminar automáticamente instancias de Amazon EC2 para adaptarse dinámicamente a cargas de trabajo variables. ¿Qué servicio o función cumplirá con estos requisitos?",
    "options": [
      "Amazon DynamoDB",
      "Amazon EC2 Spot Instances",
      "AWS Snow Family",
      "Amazon EC2 Auto Scaling"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon EC2 Auto Scaling agrega o elimina instancias EC2 automáticamente según políticas basadas en la demanda."
  },
  {
    "id": 223,
    "question": "Un usuario desea automatizar de forma segura la gestión y rotación de credenciales compartidas entre aplicaciones dedicando el menor tiempo posible a tareas administrativas. ¿Qué servicio o función debe usar?",
    "options": [
      "AWS CloudHSM",
      "AWS Key Management Service (AWS KMS)",
      "AWS Secrets Manager",
      "Cifrado del lado del servidor"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Secrets Manager automatiza el almacenamiento seguro, la gestión y la rotación programada de credenciales y secretos con mínima carga operativa."
  },
  {
    "id": 224,
    "question": "¿Qué servicio de seguridad reconoce y clasifica automáticamente datos confidenciales o propiedad intelectual en AWS?",
    "options": [
      "Amazon GuardDuty",
      "Amazon Macie",
      "Amazon Inspector",
      "AWS Shield"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Macie utiliza Machine Learning y coincidencia de patrones para descubrir y clasificar automáticamente datos confidenciales en Amazon S3."
  },
  {
    "id": 225,
    "question": "¿Qué acciones son mejores prácticas para el usuario raíz (root user) de una cuenta de AWS?",
    "options": [
      "Compartir las credenciales del usuario raíz con los miembros del equipo.",
      "Crear múltiples usuarios raíz para la cuenta, separados por entorno.",
      "Habilitar la autenticación multifactor (MFA) en el usuario raíz.",
      "Crear un usuario de IAM con privilegios de administrador para tareas diarias en lugar de usar el usuario raíz.",
      "Usar acceso programático en lugar del usuario raíz y contraseña."
    ],
    "correct": [
      2,
      3
    ],
    "multiple": true,
    "explanation": "Las mejores prácticas para el usuario raíz incluyen habilitar MFA y evitar usarlo para tareas diarias creando usuarios de IAM con permisos administrativos."
  },
  {
    "id": 226,
    "question": "Una empresa ejecuta una carga de trabajo crítica en una instancia de base de datos Amazon RDS y necesita que sea altamente disponible con un tiempo de recuperación inferior a 5 minutos. ¿Qué solución cumplirá estos requisitos?",
    "options": [
      "Crear una réplica de lectura de la instancia de base de datos.",
      "Crear una plantilla de la instancia usando AWS CloudFormation.",
      "Tomar instantáneas frecuentes y almacenarlas en Amazon S3.",
      "Modificar la instancia de base de datos para que sea un despliegue Multi-AZ."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Un despliegue Multi-AZ en Amazon RDS mantiene una réplica síncrona en espera en otra Zona de Disponibilidad con conmutación automática por error en menos de 5 minutos."
  },
  {
    "id": 227,
    "question": "Una empresa planea migrar su aplicación a AWS y ejecutarla en instancias de Amazon EC2 con uso continuo durante 1 año. ¿Qué opción de compra es la MÁS rentable?",
    "options": [
      "Instancias reservadas (Reserved Instances)",
      "Instancias Spot (Spot Instances)",
      "Instancias bajo demanda (On-Demand Instances)",
      "Hosts dedicados (Dedicated Hosts)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las Reserved Instances ofrecen importantes descuentos sobre On-Demand para cargas de trabajo con uso continuo y predecible durante 1 o 3 años."
  },
  {
    "id": 228,
    "question": "Una empresa necesita transferir datos entre un bucket de Amazon S3 y una aplicación local. ¿Quién es responsable de la seguridad de estos datos según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "La empresa",
      "AWS",
      "El proveedor de firewall",
      "Un socio de AWS Marketplace"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "El cliente (la empresa) es siempre responsable de proteger sus datos en tránsito y en reposo, así como de gestionar los permisos de acceso."
  },
  {
    "id": 229,
    "question": "¿Qué pilar del AWS Well-Architected Framework se refiere a la capacidad de un sistema para recuperarse de interrupciones de infraestructura o servicio y adquirir recursos de cómputo dinámicamente?",
    "options": [
      "Seguridad",
      "Fiabilidad",
      "Eficiencia del rendimiento",
      "Optimización de costos"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "El pilar de Fiabilidad (Reliability) se enfoca en recuperarse automáticamente ante fallos y escalar dinámicamente para satisfacer la demanda."
  },
  {
    "id": 230,
    "question": "Una empresa desea identificar buckets de Amazon S3 que estén compartidos con otra cuenta de AWS. ¿Qué servicio o función de AWS cumplirá con estos requisitos?",
    "options": [
      "AWS Lake Formation",
      "Informe de credenciales de IAM",
      "Amazon CloudWatch",
      "IAM Access Analyzer"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "IAM Access Analyzer analiza las políticas de recursos para identificar buckets de S3 compartidos con cuentas externas."
  },
  {
    "id": 231,
    "question": "¿Qué servicio de AWS brinda a los usuarios la capacidad de crear paneles interactivos de inteligencia empresarial (BI) que incluyen información generada por aprendizaje automático (ML)?",
    "options": [
      "Amazon Athena",
      "Amazon Kendra",
      "Amazon QuickSight",
      "Amazon Redshift"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon QuickSight es un servicio de BI sin servidor que permite crear paneles interactivos con capacidades integradas de Machine Learning."
  },
  {
    "id": 232,
    "question": "¿Cuál de las siguientes es una propuesta de valor de AWS que describe la capacidad de un usuario para escalar infraestructura según la demanda?",
    "options": [
      "Velocidad de innovación",
      "Elasticidad de recursos",
      "Arquitectura desacoplada",
      "Despliegue global"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La elasticidad de recursos describe la capacidad de escalar automáticamente la infraestructura hacia arriba o hacia abajo según la demanda real."
  },
  {
    "id": 233,
    "question": "¿Qué acción es una mejor práctica de seguridad para acceder a datos confidenciales almacenados en un bucket de Amazon S3?",
    "options": [
      "Habilitar la replicación entre regiones (CRR) en el bucket de S3.",
      "Usar roles de IAM para aplicaciones que requieran acceso al bucket de S3.",
      "Configurar AWS WAF para evitar el acceso no autorizado al bucket de S3.",
      "Configurar Amazon GuardDuty para evitar el acceso no autorizado al bucket de S3."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Usar roles de IAM otorga credenciales temporales a las aplicaciones que acceden a S3, evitando almacenar claves permanentes en el código."
  },
  {
    "id": 234,
    "question": "Una empresa desea comprender la ventaja operativa de la agilidad en la nube. ¿Cómo proporciona AWS agilidad a los usuarios?",
    "options": [
      "La capacidad de garantizar alta disponibilidad desplegando en múltiples regiones",
      "Un modelo de pago por uso para muchos servicios y recursos",
      "La capacidad de transferir la gestión de infraestructura a la nube de AWS",
      "La capacidad de aprovisionar y desaprovisionar recursos rápidamente con mínimo esfuerzo"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "La agilidad en AWS se logra mediante la capacidad de aprovisionar y liberar recursos de TI en minutos con mínimo esfuerzo."
  },
  {
    "id": 235,
    "question": "Una empresa necesita un portal central de usuarios para que puedan iniciar sesión en aplicaciones empresariales de terceros compatibles con SAML 2.0. ¿Qué servicio de AWS cumplirá con este requisito?",
    "options": [
      "AWS Identity and Access Management (IAM)",
      "Amazon Cognito",
      "AWS IAM Identity Center (AWS Single Sign-On)",
      "AWS CLI"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS IAM Identity Center (antes AWS SSO) ofrece un portal centralizado de inicio de sesión único para múltiples cuentas de AWS y aplicaciones SAML 2.0."
  },
  {
    "id": 236,
    "question": "¿Qué servicio de AWS deben usar los usuarios para conocer la disponibilidad y el estado operativo de los servicios de AWS?",
    "options": [
      "Amazon EventBridge",
      "AWS Service Catalog",
      "AWS Control Tower",
      "AWS Health Dashboard"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Health Dashboard proporciona visibilidad personalizada y en tiempo real sobre la disponibilidad, interrupciones y mantenimiento de los servicios de AWS."
  },
  {
    "id": 237,
    "question": "¿Qué servicio o herramienta de AWS se puede utilizar para capturar información sobre el tráfico entrante y saliente en una Amazon VPC?",
    "options": [
      "VPC Flow Logs",
      "Amazon Inspector",
      "Servicios de punto de enlace de VPC",
      "NAT gateway"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "VPC Flow Logs captura metadatos del tráfico IP entrante y saliente en las interfaces de red de una VPC y los envía a CloudWatch Logs o S3."
  },
  {
    "id": 238,
    "question": "¿Qué es lo que el cliente SIEMPRE es responsable de administrar según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Licencias de software",
      "Redes",
      "Datos del cliente",
      "Claves de cifrado"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Independientemente del servicio de AWS utilizado, el cliente siempre conserva la propiedad y responsabilidad total de sus propios datos."
  },
  {
    "id": 239,
    "question": "¿Qué servicio de AWS se puede utilizar para recuperar informes de cumplimiento bajo demanda?",
    "options": [
      "AWS Secrets Manager",
      "AWS Artifact",
      "AWS Security Hub",
      "AWS Certificate Manager"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Artifact proporciona acceso bajo demanda y de autoservicio a informes de cumplimiento (SOC, PCI, ISO) y acuerdos de AWS."
  },
  {
    "id": 240,
    "question": "¿Qué servicio de AWS permite a los usuarios verificar vulnerabilidades en instancias de Amazon EC2 utilizando plantillas de evaluación predefinidas?",
    "options": [
      "AWS WAF",
      "AWS Trusted Advisor",
      "Amazon Inspector",
      "AWS Shield"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Inspector evalúa automáticamente instancias EC2 en busca de vulnerabilidades y desviaciones de seguridad mediante evaluaciones y reglas automatizadas."
  },
  {
    "id": 241,
    "question": "Una empresa planea migrar a la nube de AWS y está recopilando información sobre su infraestructura local, como nombre de host, dirección IP y dirección MAC. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "AWS DataSync",
      "AWS Application Migration Service",
      "AWS Application Discovery Service",
      "AWS Database Migration Service (AWS DMS)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Application Discovery Service recopila información detallada de servidores locales (hostname, IP, MAC, procesos y uso) para planificar migraciones."
  },
  {
    "id": 242,
    "question": "¿Qué acción ayudará a aumentar la seguridad en la nube de AWS?",
    "options": [
      "Habilitar el acceso programático para todos los usuarios de IAM.",
      "Usar usuarios de IAM en lugar de roles de IAM para delegar permisos.",
      "Rotar las claves de acceso de forma periódica.",
      "Usar políticas integradas (inline) en lugar de políticas administradas por el cliente."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Rotar las claves de acceso periódicamente limita el tiempo de exposición en caso de que una credencial se vea comprometida."
  },
  {
    "id": 243,
    "question": "Una empresa planea migrar su aplicación a la nube de AWS. ¿Qué herramienta o conjunto de recursos de AWS debe usar para analizar y evaluar su preparación arquitectónica y mejores prácticas?",
    "options": [
      "AWS Cloud Adoption Framework (AWS CAF)",
      "AWS Pricing Calculator",
      "AWS Well-Architected Framework",
      "AWS Budgets"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El AWS Well-Architected Framework proporciona un marco estructurado con pilares y mejores prácticas para evaluar y mejorar la arquitectura en la nube."
  },
  {
    "id": 244,
    "question": "¿Cuál de las siguientes opciones describe parte de la funcionalidad principal de Amazon S3?",
    "options": [
      "Amazon S3 es un servicio de almacenamiento en bloque de alto rendimiento diseñado para Amazon EC2.",
      "Amazon S3 es un servicio de almacenamiento de objetos que ofrece alto rendimiento, seguridad, escalabilidad y disponibilidad de datos.",
      "Amazon S3 es un sistema de almacenamiento de archivos completamente administrado accesible mediante el protocolo SMB.",
      "Amazon S3 es un sistema NFS elástico completamente administrado para servicios de AWS y recursos locales."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon S3 es un servicio de almacenamiento de objetos altamente duradero, escalable, seguro y de alto rendimiento."
  },
  {
    "id": 245,
    "question": "¿Qué beneficio de AWS se demuestra mediante servicios tecnológicos bajo demanda que permiten a las empresas reemplazar gastos fijos iniciales por gastos variables?",
    "options": [
      "Alta disponibilidad",
      "Economías de escala",
      "Precios de pago por uso (Pay-as-you-go)",
      "Alcance global"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Los precios de pago por uso permiten cambiar gastos fijos de capital (CapEx) por gastos variables operativos (OpEx), pagando solo por lo consumido."
  },
  {
    "id": 246,
    "question": "¿Qué servicios o funciones de AWS permiten a los usuarios conectar redes locales (on-premises) a una VPC?",
    "options": [
      "AWS VPN",
      "Elastic Load Balancing",
      "AWS Direct Connect",
      "Emparejamiento de VPC (VPC peering)",
      "Amazon CloudFront"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "AWS VPN (conexión cifrada por Internet) y AWS Direct Connect (conexión física dedicada) permiten conectar redes locales a una Amazon VPC."
  },
  {
    "id": 247,
    "question": "Un usuario necesita desplegar rápidamente una base de datos no relacional en AWS sin administrar el hardware subyacente ni el software de base de datos. ¿Qué servicio de AWS puede utilizar?",
    "options": [
      "Amazon RDS",
      "Amazon DynamoDB",
      "Amazon Aurora",
      "Amazon Redshift"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon DynamoDB es una base de datos NoSQL (no relacional) completamente administrada y sin servidor."
  },
  {
    "id": 248,
    "question": "¿Qué acciones son ejemplos del esfuerzo de una empresa por ajustar el tamaño (rightsize) de sus recursos de AWS para controlar los costos en la nube?",
    "options": [
      "Cambiar de Amazon RDS a Amazon DynamoDB para conjuntos de datos NoSQL.",
      "Basar la selección de tipos de instancias Amazon EC2 en patrones de utilización históricos.",
      "Usar políticas de ciclo de vida de Amazon S3 para mover objetos poco consultados a niveles de almacenamiento de menor costo.",
      "Usar despliegues Multi-AZ para Amazon RDS.",
      "Reemplazar instancias EC2 existentes con AWS Elastic Beanstalk."
    ],
    "correct": [
      1,
      2
    ],
    "multiple": true,
    "explanation": "Seleccionar tipos de instancias EC2 según el uso histórico y mover objetos poco usados a clases más económicas en S3 son prácticas directas de rightsizing."
  },
  {
    "id": 249,
    "question": "¿Qué servicio o función de AWS puede utilizar una empresa para aplicar reglas de seguridad a instancias específicas de Amazon EC2?",
    "options": [
      "ACL de red (Network ACLs)",
      "Grupos de seguridad (Security groups)",
      "AWS Trusted Advisor",
      "AWS WAF"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Los Security Groups actúan como firewalls virtuales con estado a nivel de instancia EC2 para controlar el tráfico entrante y saliente."
  },
  {
    "id": 250,
    "question": "¿Qué principios de diseño respaldan el pilar de Fiabilidad (Reliability) del AWS Well-Architected Framework?",
    "options": [
      "Ejecutar operaciones como código.",
      "Habilitar la trazabilidad.",
      "Escalar automáticamente para satisfacer la demanda.",
      "Desplegar recursos globalmente para mejorar el tiempo de respuesta.",
      "Recuperarse automáticamente ante fallos."
    ],
    "correct": [
      2,
      4
    ],
    "multiple": true,
    "explanation": "Escalar automáticamente según la demanda y recuperarse automáticamente ante fallos son principios clave del pilar de Fiabilidad."
  },
  {
    "id": 251,
    "question": "Una empresa que utiliza AWS necesita transferir 2 TB de datos. ¿Qué tipo de transferencia de esos datos no tendría costo para la empresa?",
    "options": [
      "Transferencia de datos entrante desde Internet",
      "Transferencia de datos saliente hacia Internet",
      "Transferencia de datos entre regiones de AWS",
      "Transferencia de datos entre Zonas de Disponibilidad"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS no cobra por la transferencia de datos entrante (ingress) desde Internet hacia AWS."
  },
  {
    "id": 252,
    "question": "Una empresa desea crear plantillas que pueda reutilizar para desplegar múltiples recursos de AWS. ¿Qué servicio o función puede utilizar?",
    "options": [
      "AWS Marketplace",
      "Amazon Machine Image (AMI)",
      "AWS CloudFormation",
      "AWS OpsWorks"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS CloudFormation permite crear plantillas reutilizables (YAML/JSON) para aprovisionar y gestionar múltiples recursos de AWS de forma consistente."
  },
  {
    "id": 253,
    "question": "Una empresa está creando una aplicación que requiere enviar, almacenar y recibir mensajes entre componentes procesándolos en orden primero en entrar, primero en salir (FIFO). ¿Qué servicio de AWS debe usar?",
    "options": [
      "AWS Step Functions",
      "Amazon Simple Notification Service (Amazon SNS)",
      "Amazon Kinesis Data Streams",
      "Amazon Simple Queue Service (Amazon SQS)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon SQS ofrece colas FIFO que garantizan la entrega y el procesamiento exacto de los mensajes en el mismo orden en que se enviaron."
  },
  {
    "id": 254,
    "question": "¿Qué servicio o función de AWS es un servicio preautenticado basado en navegador que se puede iniciar directamente desde la AWS Management Console?",
    "options": [
      "AWS API",
      "AWS Lightsail",
      "AWS Cloud9",
      "AWS CloudShell"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS CloudShell proporciona un entorno de línea de comandos basado en navegador y preautenticado directamente desde la consola de AWS."
  },
  {
    "id": 255,
    "question": "Una empresa desea migrar su base de datos a un servicio administrado de AWS compatible con PostgreSQL. ¿Qué servicios de AWS cumplirán con estos requisitos?",
    "options": [
      "Amazon Athena",
      "Amazon RDS",
      "Amazon EC2",
      "Amazon DynamoDB",
      "Amazon Aurora"
    ],
    "correct": [
      1,
      4
    ],
    "multiple": true,
    "explanation": "Tanto Amazon RDS (con motor PostgreSQL) como Amazon Aurora (compatible con PostgreSQL) son servicios administrados de bases de datos relacionales."
  },
  {
    "id": 256,
    "question": "Una empresa tiene una flota de barcos de carga con sensores que recopilan datos en el mar, donde la conectividad a Internet es intermitente o nula. Necesita recopilar, formatear y procesar datos en el mar y moverlos a AWS después. ¿Qué servicio debe usar?",
    "options": [
      "AWS IoT Core",
      "Amazon Lightsail",
      "AWS Storage Gateway",
      "AWS Snowball Edge"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Snowball Edge ofrece cómputo y almacenamiento en el borde (edge) para entornos desconectados y permite enviar físicamente los datos a AWS posteriormente."
  },
  {
    "id": 257,
    "question": "Una empresa aloja una aplicación en múltiples instancias de Amazon EC2 que utiliza Amazon SNS para enviar mensajes. ¿Qué servicio o función otorgará a la aplicación permiso para acceder a los servicios requeridos?",
    "options": [
      "AWS Certificate Manager (ACM)",
      "Roles de IAM (IAM roles)",
      "AWS Security Hub",
      "Amazon GuardDuty"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Asignar un rol de IAM a las instancias EC2 otorga permisos temporales y seguros para que la aplicación invoque servicios como Amazon SNS."
  },
  {
    "id": 258,
    "question": "Un usuario tiene conocimientos limitados de los servicios de AWS, pero desea desplegar rápidamente una aplicación escalable de Node.js en la nube de AWS. ¿Qué servicio debe utilizar?",
    "options": [
      "AWS CloudFormation",
      "AWS Elastic Beanstalk",
      "Amazon EC2",
      "AWS OpsWorks"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Elastic Beanstalk simplifica el despliegue rápido de aplicaciones (como Node.js) gestionando automáticamente el aprovisionamiento, balanceo de carga y escalado."
  },
  {
    "id": 259,
    "question": "Una empresa necesita una red de entrega de contenido (CDN) que proporcione entrega segura de datos, videos, aplicaciones y APIs a usuarios globales con baja latencia y altas velocidades de transferencia. ¿Qué servicio cumple estos requisitos?",
    "options": [
      "Amazon CloudFront",
      "Elastic Load Balancing",
      "Amazon S3",
      "Amazon Elastic Transcoder"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon CloudFront es el servicio CDN global de AWS que entrega contenido con baja latencia a través de su red de ubicaciones periféricas."
  },
  {
    "id": 260,
    "question": "Una empresa necesita usar software de terceros para su carga de trabajo en AWS. ¿Qué servicio o función de AWS puede usar para comprar el software?",
    "options": [
      "AWS Resource Access Manager",
      "AWS Managed Services",
      "AWS License Manager",
      "AWS Marketplace"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Marketplace es el catálogo digital donde las empresas pueden buscar, comprar y desplegar software y servicios de terceros en AWS."
  },
  {
    "id": 261,
    "question": "Una empresa necesita almacenamiento de archivos completamente administrado, altamente confiable y escalable accesible a través del protocolo Server Message Block (SMB). ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "Amazon S3",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon FSx for Windows File Server",
      "Amazon Elastic Block Store (Amazon EBS)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon FSx for Windows File Server proporciona almacenamiento de archivos completamente administrado con soporte nativo para el protocolo SMB y Active Directory."
  },
  {
    "id": 262,
    "question": "Una empresa necesita configurar y administrar centralmente los grupos de seguridad de Amazon VPC en múltiples cuentas de AWS dentro de una organización en AWS Organizations. ¿Qué servicio de AWS debe usar?",
    "options": [
      "AWS Firewall Manager",
      "Amazon GuardDuty",
      "Amazon Detective",
      "AWS WAF"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Firewall Manager permite configurar y administrar de forma centralizada reglas de firewall, incluidos los grupos de seguridad de VPC, en todas las cuentas de AWS Organizations."
  },
  {
    "id": 263,
    "question": "¿Qué tarea es responsabilidad de AWS según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Configurar la gestión de identidades y accesos para aplicaciones.",
      "Administrar opciones de cifrado para datos almacenados en AWS.",
      "Configurar grupos de seguridad para instancias de Amazon EC2.",
      "Mantener el hardware físico de la infraestructura."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS es responsable de la seguridad DE la nube, lo que incluye el mantenimiento del hardware físico y las instalaciones de sus centros de datos."
  },
  {
    "id": 264,
    "question": "Una empresa tiene una instancia de Amazon EC2 en una subred privada y desea iniciar una conexión a Internet para descargar actualizaciones del sistema operativo impidiendo que el tráfico de Internet acceda a la instancia. ¿Qué servicio administrado de AWS permite esto?",
    "options": [
      "Punto de enlace de VPC (VPC endpoint)",
      "NAT gateway",
      "Amazon PrivateLink",
      "Emparejamiento de VPC (VPC peering)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Un NAT Gateway permite a las instancias en subredes privadas iniciar conexiones salientes hacia Internet mientras bloquea conexiones entrantes no solicitadas."
  },
  {
    "id": 265,
    "question": "¿Qué acciones son responsabilidad de AWS según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Asegurar la capa de virtualización",
      "Aplicar parches al sistema operativo en instancias de Amazon EC2",
      "Aplicar una política estricta de contraseñas para usuarios de IAM",
      "Aplicar parches al sistema operativo en instancias de Amazon RDS",
      "Configurar grupos de seguridad y ACL de red"
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "AWS es responsable de asegurar la capa de virtualización y de aplicar parches al sistema operativo subyacente en servicios administrados como Amazon RDS."
  },
  {
    "id": 266,
    "question": "Una empresa almacena datos a los que no se accederá con frecuencia en AWS. Si necesita acceder a ellos, deben recuperarse en un plazo de 12 horas y requiere el menor costo de almacenamiento por gigabyte. ¿Qué clase de almacenamiento de Amazon S3 cumplirá estos requisitos?",
    "options": [
      "S3 Standard",
      "S3 Glacier Flexible Retrieval",
      "S3 One Zone-Infrequent Access (S3 One Zone-IA)",
      "S3 Standard-Infrequent Access (S3 Standard-IA)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "S3 Glacier Flexible Retrieval ofrece almacenamiento de archivo de muy bajo costo con tiempos de recuperación que van desde minutos hasta 12 horas."
  },
  {
    "id": 267,
    "question": "¿Qué servicio o recurso de AWS se puede utilizar para identificar los servicios que un usuario ha utilizado dentro de un rango de fechas específico?",
    "options": [
      "Listas de control de acceso (ACLs) de Amazon S3",
      "AWS Certificate Manager (ACM)",
      "Network Access Analyzer",
      "AWS Identity and Access Management Access Analyzer"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "IAM Access Analyzer analiza la actividad de acceso y los registros de CloudTrail para identificar qué servicios ha utilizado un usuario en un rango de fechas."
  },
  {
    "id": 268,
    "question": "Una empresa necesita contratar consultores externos (terceros) para ayudar a mantener y dar soporte a su entorno de AWS y sus necesidades comerciales. ¿Qué servicio o recurso de AWS cumplirá con estos requisitos?",
    "options": [
      "AWS Support",
      "AWS Organizations",
      "AWS Service Catalog",
      "AWS Partner Network (APN)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Partner Network (APN) conecta a las empresas con consultores externos certificados, integradores y socios tecnológicos especializados en AWS."
  },
  {
    "id": 269,
    "question": "Una empresa desea crear paneles de Amazon QuickSight cada semana utilizando sus datos detallados de facturación. ¿Qué función o herramienta de AWS puede utilizar?",
    "options": [
      "AWS Budgets",
      "AWS Cost Explorer",
      "AWS Cost and Usage Report",
      "AWS Cost Anomaly Detection"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Cost and Usage Report (CUR) entrega el conjunto de datos de costos y uso más granular a un bucket de S3, ideal para alimentar paneles de QuickSight."
  },
  {
    "id": 270,
    "question": "Una empresa planea mover copias de seguridad de datos a la nube de AWS y necesita reemplazar el almacenamiento local con almacenamiento basado en la nube pero con caché local. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Storage Gateway",
      "AWS Snowcone",
      "AWS Backup",
      "Amazon Elastic File System (Amazon EFS)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Storage Gateway proporciona almacenamiento híbrido en la nube con caché local para acceso de baja latencia a los datos más frecuentes."
  },
  {
    "id": 271,
    "question": "Una empresa necesita organizar sus recursos y rastrear los costos de AWS a un nivel detallado por departamento comercial, entorno y aplicación. ¿Qué solución cumplirá con estos requisitos?",
    "options": [
      "Acceder a la consola de AWS Cost Management para organizar recursos y configurar un presupuesto.",
      "Usar etiquetas (tags) para organizar los recursos y activar etiquetas de asignación de costos (cost allocation tags) para rastrear costos detalladamente.",
      "Crear paneles de Amazon CloudWatch para organizar y rastrear costos individualmente.",
      "Acceder al panel de AWS Billing and Cost Management para organizar el consumo de recursos."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Etiquetar recursos (tags) y activar las etiquetas de asignación de costos (cost allocation tags) permite desglosar y rastrear gastos por departamento, entorno y aplicación."
  },
  {
    "id": 272,
    "question": "Una empresa necesita planificar, programar y ejecutar cientos de miles de trabajos de cómputo en AWS. ¿Qué servicio de AWS puede usar para cumplir con este requisito?",
    "options": [
      "AWS Step Functions",
      "AWS Service Catalog",
      "Amazon Simple Queue Service (Amazon SQS)",
      "AWS Batch"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Batch planifica, programa y ejecuta automáticamente cientos de miles de trabajos de cómputo por lotes escalando los recursos necesarios."
  },
  {
    "id": 273,
    "question": "¿Qué servicios o funciones de AWS proporcionan alta disponibilidad y baja latencia al habilitar la conmutación por error (failover) entre diferentes regiones de AWS?",
    "options": [
      "Amazon Route 53",
      "Network Load Balancer",
      "Amazon S3 Transfer Acceleration",
      "AWS Global Accelerator",
      "Application Load Balancer"
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "Tanto Amazon Route 53 (con comprobaciones de estado y políticas de enrutamiento) como AWS Global Accelerator proporcionan failover rápido y baja latencia entre regiones."
  },
  {
    "id": 274,
    "question": "¿Cuál de las siguientes es una forma de utilizar grupos de Amazon EC2 Auto Scaling para escalar la capacidad en la nube de AWS?",
    "options": [
      "Escalar automáticamente la cantidad de instancias EC2 hacia afuera o hacia adentro según la demanda.",
      "Usar instancias EC2 sin servidor.",
      "Escalar automáticamente el tamaño de las instancias EC2 hacia arriba o hacia abajo según la demanda.",
      "Transferir recursos de CPU no utilizados entre instancias EC2."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon EC2 Auto Scaling escala horizontalmente (scale out / scale in) agregando o eliminando instancias EC2 automáticamente según la demanda."
  },
  {
    "id": 275,
    "question": "¿Qué capacidades son beneficios de la nube de AWS?",
    "options": [
      "Cambiar gastos variables por gastos de capital.",
      "Desplegar globalmente en minutos.",
      "Planificar la capacidad antes de los despliegues.",
      "Aprovechar las economías de escala.",
      "Reducir las dependencias de la conectividad de red."
    ],
    "correct": [
      1,
      3
    ],
    "multiple": true,
    "explanation": "Dos grandes beneficios de la nube de AWS son desplegar globalmente en minutos y aprovechar las economías de escala."
  },
  {
    "id": 276,
    "question": "¿Qué servicio de seguridad de AWS protege a las aplicaciones contra ataques de denegación de servicio distribuido (DDoS) con detección siempre activa y mitigaciones automáticas en línea?",
    "options": [
      "Amazon Inspector",
      "AWS Web Application Firewall (AWS WAF)",
      "Elastic Load Balancing (ELB)",
      "AWS Shield"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Shield es el servicio administrado de protección contra ataques DDoS con detección siempre activa y mitigación automática."
  },
  {
    "id": 277,
    "question": "¿Qué servicio de AWS permite a los usuarios modelar y aprovisionar recursos de AWS utilizando lenguajes de programación comunes?",
    "options": [
      "AWS CloudFormation",
      "AWS CodePipeline",
      "AWS Cloud Development Kit (AWS CDK)",
      "AWS Systems Manager"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS CDK permite definir y aprovisionar infraestructura en AWS usando lenguajes de programación comunes como TypeScript, Python, Java y .NET."
  },
  {
    "id": 278,
    "question": "¿Qué modelo de precios de instancias de Amazon EC2 puede ofrecer descuentos de hasta el 90%?",
    "options": [
      "Instancias reservadas (Reserved Instances)",
      "Bajo demanda (On-Demand)",
      "Hosts dedicados (Dedicated Hosts)",
      "Instancias Spot (Spot Instances)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Las Spot Instances aprovechan la capacidad sobrante de EC2 y pueden ofrecer descuentos de hasta un 90% frente a los precios On-Demand."
  },
  {
    "id": 279,
    "question": "¿Cuál de las siguientes opciones actúa como un firewall a nivel de instancia para controlar el acceso entrante y saliente?",
    "options": [
      "Lista de control de acceso de red (Network ACL)",
      "Grupos de seguridad (Security groups)",
      "AWS Trusted Advisor",
      "Puertas de enlace privadas virtuales (Virtual private gateways)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Los Security Groups actúan como firewalls virtuales con estado a nivel de instancia EC2."
  },
  {
    "id": 280,
    "question": "Una empresa debe poder desarrollar, probar y lanzar una aplicación en la nube de AWS rápidamente. ¿Qué ventaja de la computación en la nube cumplirá con estos requisitos?",
    "options": [
      "Dejar de adivinar la capacidad",
      "Cambiar gastos fijos por gastos variables",
      "Lograr economías de escala",
      "Aumentar la velocidad y la agilidad"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Aumentar la velocidad y la agilidad permite aprovisionar recursos en minutos para desarrollar, probar y lanzar aplicaciones mucho más rápido."
  },
  {
    "id": 281,
    "question": "Una empresa tiene equipos con diferentes roles y responsabilidades y los empleados cambian de equipo con frecuencia. ¿Qué recurso de IAM debería usar la empresa para administrar permisos con la MENOR carga operativa?",
    "options": [
      "Grupos de usuarios de IAM",
      "Roles de IAM (IAM roles)",
      "Perfiles de instancia de IAM",
      "Políticas de IAM para usuarios individuales"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Los roles de IAM permiten gestionar permisos de forma dinámica con credenciales temporales, reduciendo la carga operativa cuando los empleados cambian de equipo o función."
  },
  {
    "id": 282,
    "question": "¿Qué servicio de AWS puede utilizar una empresa para almacenar y cifrar contraseñas de una base de datos de forma segura?",
    "options": [
      "AWS Shield",
      "AWS Secrets Manager",
      "AWS Identity and Access Management (IAM)",
      "Amazon Cognito"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Secrets Manager almacena, cifra (con AWS KMS) y rota automáticamente contraseñas de bases de datos y otros secretos."
  },
  {
    "id": 283,
    "question": "¿Qué puede utilizar un profesional de la nube para recuperar documentos de seguridad y cumplimiento de AWS y presentarlos como evidencia a un auditor o regulador?",
    "options": [
      "AWS Certificate Manager",
      "AWS Systems Manager",
      "AWS Artifact",
      "Amazon Inspector"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Artifact es el repositorio centralizado bajo demanda para descargar informes de seguridad y cumplimiento (SOC, PCI, ISO) para auditores y reguladores."
  },
  {
    "id": 284,
    "question": "¿Qué tipos de cifrado se pueden utilizar para proteger objetos en reposo en Amazon S3?",
    "options": [
      "Cifrado del lado del servidor con claves administradas por Amazon S3 (SSE-S3)",
      "Cifrado del lado del servidor con claves administradas por AWS KMS (SSE-KMS)",
      "TLS",
      "SSL",
      "Cifrado de datos transparente (TDE)"
    ],
    "correct": [
      0,
      1
    ],
    "multiple": true,
    "explanation": "SSE-S3 y SSE-KMS cifran objetos en reposo en Amazon S3, mientras que TLS/SSL cifran datos en tránsito."
  },
  {
    "id": 285,
    "question": "Una empresa desea integrar su sitio web de compras en línea con credenciales de inicio de sesión de redes sociales. ¿Qué servicio de AWS puede utilizar?",
    "options": [
      "AWS Directory Service",
      "AWS Identity and Access Management (IAM)",
      "Amazon Cognito",
      "AWS IAM Identity Center (AWS Single Sign-On)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Cognito gestiona el registro e inicio de sesión de usuarios en aplicaciones web y móviles, admitiendo proveedores sociales como Google, Facebook y Apple."
  },
  {
    "id": 286,
    "question": "¿Qué servicio de AWS se utiliza para rastrear, registrar y auditar cambios de configuración realizados en los recursos de AWS?",
    "options": [
      "AWS Shield",
      "AWS Config",
      "AWS IAM",
      "Amazon Inspector"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Config registra continuamente el historial de configuraciones de los recursos de AWS y evalúa su cumplimiento frente a reglas definidas."
  },
  {
    "id": 287,
    "question": "Un cliente ejecuta una instancia Amazon Linux EC2 bajo demanda (On-Demand) durante 3 horas, 5 minutos y 6 segundos. ¿Por cuánto tiempo se le facturará al cliente?",
    "options": [
      "3 horas y 5 minutos",
      "3 horas, 5 minutos y 6 segundos",
      "3 horas y 6 minutos",
      "4 horas"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las instancias On-Demand de Amazon Linux se facturan por segundo (con un mínimo de 60 segundos), por lo que se facturan exactamente 3 horas, 5 minutos y 6 segundos."
  },
  {
    "id": 288,
    "question": "El sitio web de una empresa está sufriendo ataques DDoS. ¿Qué servicio de AWS puede ayudar a proteger el sitio web contra estos ataques?",
    "options": [
      "AWS Resource Access Manager",
      "AWS Amplify",
      "AWS Shield",
      "Amazon GuardDuty"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Shield es el servicio administrado de AWS diseñado específicamente para proteger aplicaciones y sitios web contra ataques DDoS."
  },
  {
    "id": 289,
    "question": "Una empresa desea una evaluación personalizada de su entorno local actual para comprender sus costos proyectados de ejecución en la nube de AWS. ¿Qué servicio o herramienta cumplirá con estos requisitos?",
    "options": [
      "AWS Trusted Advisor",
      "Amazon Inspector",
      "AWS Control Tower",
      "Migration Evaluator"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Migration Evaluator recopila datos de utilización del entorno local y genera un análisis basado en datos con proyecciones de costos en AWS."
  },
  {
    "id": 290,
    "question": "Una empresa con múltiples unidades de negocio desea administrar y gobernar centralmente sus entornos de AWS, automatizar la creación de cuentas, aplicar políticas de control de servicios (SCPs) y simplificar la facturación. ¿Qué servicio o herramienta debe usar?",
    "options": [
      "AWS Organizations",
      "Cost Explorer",
      "AWS Budgets",
      "AWS Trusted Advisor"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Organizations permite automatizar la creación de cuentas, agruparlas en OUs, aplicar SCPs y consolidar la facturación centralmente."
  },
  {
    "id": 291,
    "question": "Una empresa aloja una aplicación en AWS y desea verificar que los servicios subyacentes y la infraestructura general de AWS estén operando con normalidad. ¿Qué combinación de servicios puede usar?",
    "options": [
      "AWS Personal Health Dashboard",
      "AWS Systems Manager",
      "AWS Trusted Advisor",
      "AWS Service Health Dashboard",
      "AWS Service Catalog"
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "AWS Personal Health Dashboard muestra alertas específicas de tu cuenta y AWS Service Health Dashboard muestra el estado general global de los servicios de AWS."
  },
  {
    "id": 292,
    "question": "Una empresa necesita migrar una base de datos PostgreSQL desde sus instalaciones locales a Amazon RDS. ¿Qué servicio o herramienta de AWS debe utilizar?",
    "options": [
      "Cloud Adoption Readiness Tool",
      "AWS Migration Hub",
      "AWS Database Migration Service (AWS DMS)",
      "AWS Application Migration Service"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS DMS está diseñado específicamente para migrar bases de datos (como PostgreSQL) hacia Amazon RDS con mínimo tiempo de inactividad."
  },
  {
    "id": 293,
    "question": "¿Qué concepto de la nube se demuestra mediante el uso de AWS Compute Optimizer?",
    "options": [
      "Validación de seguridad",
      "Ajuste de tamaño (Rightsizing)",
      "Elasticidad",
      "Alcance global"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Compute Optimizer analiza métricas de uso con Machine Learning para recomendar el tamaño óptimo de los recursos (rightsizing)."
  },
  {
    "id": 294,
    "question": "Una empresa aloja una gran cantidad de datos en AWS y desea identificar si alguno de esos datos debe considerarse confidencial. ¿Qué servicio de AWS cumplirá con este requisito?",
    "options": [
      "Amazon Inspector",
      "Amazon Macie",
      "AWS Identity and Access Management (IAM)",
      "Amazon CloudWatch"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Macie utiliza Machine Learning para descubrir, clasificar y alertar automáticamente sobre datos confidenciales (PII, PHI, financieros) en AWS."
  },
  {
    "id": 295,
    "question": "Un usuario tiene una carga de trabajo con estado (stateful) que se ejecutará en Amazon EC2 durante los próximos 3 años. ¿Cuál es el modelo de precios MÁS rentable?",
    "options": [
      "Instancias bajo demanda (On-Demand Instances)",
      "Instancias reservadas (Reserved Instances)",
      "Instancias dedicadas (Dedicated Instances)",
      "Instancias Spot (Spot Instances)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Reserved Instances ofrecen hasta un 75% de descuento para cargas de trabajo constantes y con estado con un compromiso de 1 o 3 años."
  },
  {
    "id": 296,
    "question": "¿Quién habilita el cifrado de datos en reposo para Amazon Elastic Block Store (Amazon EBS)?",
    "options": [
      "AWS Support",
      "Los clientes de AWS",
      "AWS Key Management Service (AWS KMS)",
      "AWS Trusted Advisor"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Los clientes de AWS son quienes habilitan y configuran el cifrado en reposo al crear volúmenes o snapshots de EBS (apoyándose en AWS KMS para las claves)."
  },
  {
    "id": 297,
    "question": "¿Qué puede lograr un usuario utilizando AWS CloudTrail?",
    "options": [
      "Generar un informe de credenciales de usuarios de IAM.",
      "Registrar llamadas a la API realizadas a los servicios de AWS.",
      "Evaluar el cumplimiento de configuraciones de recursos de AWS con políticas.",
      "Garantizar que las instancias EC2 tengan los últimos parches de seguridad."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra todas las llamadas a la API realizadas en la cuenta de AWS para auditoría, gobernanza y seguridad."
  },
  {
    "id": 298,
    "question": "Una empresa planea alojar sus cargas de trabajo en AWS. ¿Qué servicio de AWS requiere que la empresa actualice y aplique parches al sistema operativo invitado?",
    "options": [
      "Amazon DynamoDB",
      "Amazon S3",
      "Amazon EC2",
      "Amazon Aurora"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Con Amazon EC2 (IaaS), el cliente tiene el control y la responsabilidad de actualizar y aplicar parches al sistema operativo invitado."
  },
  {
    "id": 299,
    "question": "¿Qué servicio o función de AWS buscará e identificará recursos de AWS que estén compartidos externamente?",
    "options": [
      "Amazon OpenSearch Service",
      "AWS Control Tower",
      "AWS IAM Access Analyzer",
      "AWS Fargate"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS IAM Access Analyzer analiza políticas para identificar recursos (como buckets de S3 o roles de IAM) accesibles desde entidades externas."
  },
  {
    "id": 300,
    "question": "Una empresa está migrando sus cargas de trabajo a AWS y debe mantener el control total de la gestión de parches de los sistemas operativos invitados que alojan sus aplicaciones. ¿Qué servicio de AWS debe usar?",
    "options": [
      "Amazon DynamoDB",
      "Amazon EC2",
      "AWS Lambda",
      "Amazon RDS"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon EC2 proporciona servidores virtuales con control total sobre el sistema operativo y su gestión de parches."
  },
  {
    "id": 301,
    "question": "¿En qué nivel de soporte de AWS reciben los usuarios acceso a un equipo de conserjería de soporte (support concierge)?",
    "options": [
      "Basic Support",
      "Developer Support",
      "Business Support",
      "Enterprise Support"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "El equipo de AWS Support Concierge (asistencia dedicada para facturación y cuentas) está disponible exclusivamente en el plan Enterprise Support."
  },
  {
    "id": 302,
    "question": "¿Qué servicio de AWS puede utilizar una empresa para diseñar y construir visualmente aplicaciones sin servidor (serverless)?",
    "options": [
      "AWS Lambda",
      "AWS Batch",
      "AWS Application Composer",
      "AWS App Runner"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Application Composer es una herramienta de diseño visual (arrastrar y soltar) para construir y configurar arquitecturas serverless."
  },
  {
    "id": 303,
    "question": "Una empresa desea migrar a AWS y utilizar el mismo software de seguridad que usa localmente, el cual el proveedor ofrece como servicio en AWS. ¿Dónde puede comprar la solución de seguridad?",
    "options": [
      "AWS Partner Solutions Finder",
      "AWS Support Center",
      "AWS Management Console",
      "AWS Marketplace"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Marketplace es el catálogo digital oficial para buscar, comprar y desplegar software de terceros como servicio en AWS."
  },
  {
    "id": 304,
    "question": "Una empresa ha desplegado una instancia de Amazon EC2. ¿Qué opción es responsabilidad de AWS según el modelo de responsabilidad compartida?",
    "options": [
      "Gestionar y cifrar los datos de la aplicación",
      "Instalar actualizaciones y parches de seguridad del sistema operativo invitado",
      "Configuración de dispositivos de infraestructura",
      "Configuración de grupos de seguridad en cada instancia"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS es responsable de configurar y mantener los dispositivos físicos de infraestructura (servidores, redes y almacenamiento) de sus centros de datos."
  },
  {
    "id": 305,
    "question": "Una empresa desea migrar su base de datos PostgreSQL a AWS y no la utiliza con frecuencia. ¿Qué servicio o recurso de AWS cumplirá estos requisitos con la MENOR sobrecarga de administración?",
    "options": [
      "PostgreSQL en Amazon EC2",
      "Amazon RDS for PostgreSQL",
      "Amazon Aurora PostgreSQL-Compatible Edition",
      "Amazon Aurora Serverless"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon RDS for PostgreSQL automatiza tareas administrativas como parches, copias de seguridad y recuperación con mínima carga de gestión."
  },
  {
    "id": 306,
    "question": "Una empresa utiliza Amazon DynamoDB para la base de datos de su aplicación. ¿Qué tareas son responsabilidad de AWS según el modelo de responsabilidad compartida?",
    "options": [
      "Clasificar los datos.",
      "Configurar permisos de acceso.",
      "Administrar opciones de cifrado.",
      "Proporcionar puntos de enlace (endpoints) públicos para almacenar y recuperar datos.",
      "Administrar la capa de infraestructura y el sistema operativo."
    ],
    "correct": [
      3,
      4
    ],
    "multiple": true,
    "explanation": "En DynamoDB, AWS proporciona los endpoints públicos del servicio y administra la infraestructura subyacente y el sistema operativo."
  },
  {
    "id": 307,
    "question": "Una empresa desea crear una plataforma de comercio electrónico accesible globalmente utilizando un servicio web de DNS altamente disponible y escalable. ¿Qué servicio de AWS cumplirá estos requisitos?",
    "options": [
      "Amazon EC2",
      "Amazon VPC",
      "Amazon Route 53",
      "Amazon RDS"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Route 53 es el servicio web de DNS altamente disponible y escalable de AWS para enrutar usuarios hacia aplicaciones globales."
  },
  {
    "id": 308,
    "question": "¿Qué tarea de mantenimiento es responsabilidad del cliente según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Conectividad física entre Zonas de Disponibilidad",
      "Mantenimiento de switches de red",
      "Actualizaciones de hardware y parches de firmware",
      "Actualizaciones y parches de seguridad de Amazon EC2"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "El cliente es responsable de aplicar actualizaciones y parches de seguridad al sistema operativo y aplicaciones en sus instancias de Amazon EC2."
  },
  {
    "id": 309,
    "question": "Una empresa desea mejorar su postura de seguridad revisando la actividad de los usuarios a través de llamadas a la API. ¿Qué servicio de AWS cumplirá con este requisito?",
    "options": [
      "AWS WAF",
      "Amazon Detective",
      "Amazon CloudWatch",
      "AWS CloudTrail"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra todas las llamadas a la API realizadas por usuarios y servicios, proporcionando un registro auditable para revisiones de seguridad."
  },
  {
    "id": 310,
    "question": "Una empresa está migrando a la nube de AWS y planea ejecutar cargas de trabajo experimentales durante 3 a 6 meses. ¿Qué modelo de precios cumplirá con estos requisitos?",
    "options": [
      "Usar Savings Plans por un plazo de 3 años.",
      "Usar Hosts dedicados.",
      "Comprar Instancias reservadas.",
      "Usar Instancias bajo demanda (On-Demand Instances)."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Las On-Demand Instances permiten pagar solo por el uso durante esos 3 a 6 meses sin compromisos de 1 o 3 años."
  },
  {
    "id": 311,
    "question": "Una empresa con AWS Enterprise Support lanzará una nueva versión de un producto popular en 2 meses y espera un gran aumento de tráfico en sus instancias EC2. ¿Qué acción debe tomar para evaluar su preparación para escalar?",
    "options": [
      "Reemplazar las instancias EC2 con funciones de AWS Lambda.",
      "Utilizar el soporte de AWS Infrastructure Event Management (IEM).",
      "Enviar una solicitud en AWS Marketplace para monitorear el evento.",
      "Revisar los informes de cobertura en la consola de AWS Cost Management."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Infrastructure Event Management (IEM), incluido en Enterprise Support, ofrece planificación arquitectónica y soporte dedicado para eventos de alto tráfico."
  },
  {
    "id": 312,
    "question": "Una empresa desea lanzar múltiples cargas de trabajo en AWS, cada una relacionada con una unidad de negocio diferente, y separar y rastrear costos por unidad con la MENOR carga operativa. ¿Qué solución debe usar?",
    "options": [
      "Usar AWS Organizations y crear una cuenta para cada unidad de negocio.",
      "Usar una hoja de cálculo para controlar los propietarios y costos de cada recurso.",
      "Usar una tabla de Amazon DynamoDB para registrar los costos de cada unidad.",
      "Usar la consola de AWS Billing para asignar propietarios a recursos y rastrear costos."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Crear una cuenta independiente por unidad de negocio mediante AWS Organizations aísla recursos y automatiza la separación de costos con mínima carga operativa."
  },
  {
    "id": 313,
    "question": "Una empresa desea un servicio de base de datos de series temporales que facilite almacenar y analizar billones de eventos cada día. ¿Qué servicio de AWS cumplirá con este requisito?",
    "options": [
      "Amazon Neptune",
      "Amazon Timestream",
      "Amazon Forecast",
      "Amazon DocumentDB (compatible con MongoDB)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Timestream es una base de datos de series temporales sin servidor diseñada para almacenar y analizar billones de eventos diarios."
  },
  {
    "id": 314,
    "question": "¿Qué opción es un control compartido entre AWS y el cliente según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Gestión de configuración (Configuration management)",
      "Controles físicos y ambientales",
      "Autenticación de integridad de datos",
      "Gestión de identidades y accesos"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "La gestión de configuración es un control compartido: AWS gestiona la configuración de los dispositivos de infraestructura y el cliente gestiona la de sus sistemas operativos, bases de datos y aplicaciones."
  },
  {
    "id": 315,
    "question": "Una empresa a menudo no utiliza toda su capacidad actual de Amazon EC2 para ejecutar cargas de trabajo sin estado (stateless) y desea optimizar sus costos de EC2. ¿Qué tipo de instancia cumplirá estos requisitos?",
    "options": [
      "Instancias Spot (Spot Instances)",
      "Instancias dedicadas (Dedicated Instances)",
      "Instancias reservadas (Reserved Instances)",
      "Instancias bajo demanda (On-Demand Instances)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las Spot Instances ofrecen grandes descuentos (hasta 90%) y son ideales para cargas de trabajo stateless que pueden tolerar interrupciones."
  },
  {
    "id": 316,
    "question": "Una empresa desea almacenar datos en Amazon S3 a los que rara vez accede y que pueden regenerarse si es necesario, buscando la clase de almacenamiento MÁS rentable. ¿Qué clase de S3 cumplirá este requisito?",
    "options": [
      "S3 Standard",
      "S3 Intelligent-Tiering",
      "S3 Standard-Infrequent Access (S3 Standard-IA)",
      "S3 One Zone-Infrequent Access (S3 One Zone-IA)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "S3 One Zone-IA almacena datos en una sola Zona de Disponibilidad a menor costo que Standard-IA, siendo ideal para datos poco consultados y fácilmente regenerables."
  },
  {
    "id": 317,
    "question": "Una empresa ha migrado sus cargas de trabajo a AWS y desea adoptar AWS a escala y operar de manera más eficiente y segura. ¿Qué servicio o marco de AWS debe usar para soporte operativo continuo?",
    "options": [
      "AWS Support",
      "AWS Cloud Adoption Framework (AWS CAF)",
      "AWS Managed Services (AMS)",
      "AWS Well-Architected Framework"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Managed Services (AMS) proporciona soporte operativo continuo para la infraestructura en AWS, automatizando gestión de cambios, parches e incidentes."
  },
  {
    "id": 318,
    "question": "Una empresa desea aprovisionar y administrar su infraestructura de AWS utilizando lenguajes de programación comunes como TypeScript, Python, Java y .NET. ¿Qué servicio de AWS cumplirá con este requisito?",
    "options": [
      "AWS CodeBuild",
      "AWS CloudFormation",
      "AWS CLI",
      "AWS Cloud Development Kit (AWS CDK)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS CDK permite definir y aprovisionar infraestructura de AWS usando lenguajes de programación conocidos como TypeScript, Python, Java y .NET."
  },
  {
    "id": 319,
    "question": "¿Qué modelo de precios de Amazon EC2 proporciona el MAYOR ahorro de costos para un servidor de base de datos siempre activo y con tamaño adecuado (right-sized) que se ejecutará para un proyecto de 1 año?",
    "options": [
      "Instancias bajo demanda (On-Demand Instances)",
      "Instancias reservadas convertibles (Convertible Reserved Instances)",
      "Instancias Spot (Spot Instances)",
      "Instancias reservadas estándar (Standard Reserved Instances)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Las Standard Reserved Instances ofrecen el mayor descuento frente a Convertible RIs y On-Demand para servidores siempre activos con tamaño definido durante 1 año."
  },
  {
    "id": 320,
    "question": "Una empresa tiene una biblioteca de cintas física para almacenar copias de seguridad de datos y se está quedando sin espacio. Necesita ampliar la capacidad de la biblioteca de cintas hacia la nube de AWS. ¿Qué servicio de AWS debe utilizar?",
    "options": [
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon Elastic Block Store (Amazon EBS)",
      "Amazon S3",
      "AWS Storage Gateway"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Storage Gateway (Tape Gateway) actúa como una biblioteca de cintas virtuales (VTL) que se integra con el software de respaldo existente y almacena los datos en S3 Glacier."
  },
  {
    "id": 321,
    "question": "Una empresa utiliza la Capa gratuita de AWS (AWS Free Tier) para varios servicios. ¿Qué sucederá si expira el período de uso gratuito o si la aplicación supera los límites de uso de la Capa gratuita?",
    "options": [
      "Se cobrarán a la empresa las tarifas estándar de pago por uso por el consumo que exceda la Capa gratuita.",
      "AWS Support se pondrá en contacto con la empresa para configurar los cargos estándar.",
      "Se cobrarán a la empresa los servicios consumidos durante el período gratuito más cargos adicionales posteriores.",
      "La cuenta de AWS de la empresa se congelará hasta establecer un plan de pagos."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Al expirar el período gratuito o exceder los límites del AWS Free Tier, cualquier uso adicional se factura automáticamente a las tarifas estándar de pago por uso."
  },
  {
    "id": 322,
    "question": "Una empresa desea monitorear el rendimiento de sus cargas de trabajo y asegurarse de que los servicios en la nube se entreguen a un nivel que satisfaga las necesidades comerciales. ¿Qué perspectiva del AWS Cloud Adoption Framework (AWS CAF) cumple con estos requisitos?",
    "options": [
      "Negocio (Business)",
      "Gobernanza (Governance)",
      "Plataforma (Platform)",
      "Operaciones (Operations)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "La perspectiva de Operaciones del AWS CAF se centra en operar, monitorear y administrar las cargas de trabajo en la nube para cumplir los niveles de servicio acordados."
  },
  {
    "id": 323,
    "question": "Una empresa desea migrar sus aplicaciones a la nube de AWS y planea identificar y priorizar oportunidades de transformación empresarial y evaluar su preparación para la nube. ¿Qué servicio o herramienta de AWS debe utilizar?",
    "options": [
      "AWS Cloud Adoption Framework (AWS CAF)",
      "AWS Managed Services (AMS)",
      "AWS Well-Architected Framework",
      "AWS Migration Hub"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS CAF ofrece una metodología estructurada para evaluar la preparación organizacional e identificar oportunidades de transformación hacia la nube."
  },
  {
    "id": 324,
    "question": "Una empresa necesita un servicio de AWS que proporcione una línea base clara de lo que ejecuta en sus centros de datos locales y el costo proyectado de ejecutar esas cargas de trabajo en AWS. ¿Qué servicio o herramienta cumplirá con estos requisitos?",
    "options": [
      "AWS Compute Optimizer",
      "AWS Cost Explorer",
      "AWS Systems Manager Agent (SSM Agent)",
      "Migration Evaluator"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Migration Evaluator analiza el inventario y uso del entorno local para generar una línea base y proyectar los costos (TCO) en la nube de AWS."
  },
  {
    "id": 325,
    "question": "Una empresa adquirió otra corporación y ahora tiene dos cuentas de AWS. ¿Qué servicio o herramienta de AWS puede usar para consolidar la facturación de ambas cuentas?",
    "options": [
      "AWS Systems Manager",
      "AWS Organizations",
      "AWS License Manager",
      "Cost Explorer"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Organizations permite consolidar la facturación de múltiples cuentas en una sola factura y aprovechar descuentos por volumen."
  },
  {
    "id": 326,
    "question": "Una empresa desea configurar sus cargas de trabajo para que realicen sus funciones previstas y se recuperen rápidamente ante fallos. ¿Qué pilar del AWS Well-Architected Framework se alinea con estos objetivos?",
    "options": [
      "Eficiencia del rendimiento",
      "Sostenibilidad",
      "Fiabilidad",
      "Seguridad"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El pilar de Fiabilidad (Reliability) se centra en garantizar que las cargas de trabajo funcionen correctamente y se recuperen rápidamente ante fallos."
  },
  {
    "id": 327,
    "question": "¿Cuál de los siguientes es un servicio administrado de AWS utilizado específicamente para extraer, transformar y cargar (ETL) datos?",
    "options": [
      "Amazon Athena",
      "AWS Glue",
      "Amazon S3",
      "AWS Snowball Edge"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Glue es un servicio de integración de datos y ETL completamente administrado y sin servidor."
  },
  {
    "id": 328,
    "question": "Una empresa desea migrar petabytes de datos desde su centro de datos local a AWS sin utilizar una conexión a Internet. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "AWS DataSync",
      "Amazon Connect",
      "AWS Snowmobile",
      "AWS Direct Connect"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Snowmobile es un servicio de transferencia física a escala de exabytes diseñado para mover petabytes de datos sin depender de Internet."
  },
  {
    "id": 329,
    "question": "Una empresa desea recibir alertas para monitorear sus costos operativos generales en su infraestructura de nube pública de AWS. ¿Qué oferta de AWS cumplirá con estos requisitos?",
    "options": [
      "Amazon EventBridge",
      "Compute Savings Plans",
      "AWS Budgets",
      "Migration Evaluator"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Budgets permite definir presupuestos de costos y uso y configurar alertas automáticas cuando se superan los umbrales."
  },
  {
    "id": 330,
    "question": "¿Cómo ayuda el equipo de conserjería de AWS Enterprise Support (Concierge team) a los usuarios?",
    "options": [
      "Brindando soporte al desarrollo de aplicaciones",
      "Proporcionando orientación sobre arquitectura",
      "Respondiendo consultas sobre facturación y cuentas",
      "Respondiendo preguntas sobre casos de soporte técnico"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El equipo AWS Support Concierge asiste a los clientes de Enterprise Support en consultas administrativas, de facturación y gestión de cuentas."
  },
  {
    "id": 331,
    "question": "Una empresa desea ejecutar una simulación durante 3 años sin interrupciones. ¿Qué opción de compra de instancias de Amazon EC2 cumplirá con estos requisitos de la manera MÁS rentable?",
    "options": [
      "Instancias Spot (Spot Instances)",
      "Instancias reservadas (Reserved Instances)",
      "Hosts dedicados (Dedicated Hosts)",
      "Instancias bajo demanda (On-Demand Instances)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Reserved Instances ofrecen grandes descuentos (hasta 75%) para cargas de trabajo continuas y sin interrupciones con compromiso de 1 o 3 años."
  },
  {
    "id": 332,
    "question": "¿Qué servicio o recurso de AWS puede proporcionar descuentos en algunos costos de servicios de AWS a cambio de un compromiso de gasto?",
    "options": [
      "Amazon Detective",
      "AWS Pricing Calculator",
      "Savings Plans",
      "Basic Support"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Savings Plans ofrece descuentos significativos en servicios de cómputo (EC2, Lambda, Fargate) a cambio de un compromiso de gasto por hora durante 1 o 3 años."
  },
  {
    "id": 333,
    "question": "¿Cuáles de las siguientes opciones son pilares del AWS Well-Architected Framework?",
    "options": [
      "Alta disponibilidad",
      "Eficiencia del rendimiento",
      "Optimización de costos",
      "Desplegar globalmente en minutos",
      "Desarrollo continuo"
    ],
    "correct": [
      1,
      2
    ],
    "multiple": true,
    "explanation": "Eficiencia del rendimiento (Performance efficiency) y Optimización de costos (Cost optimization) son dos de los seis pilares del AWS Well-Architected Framework."
  },
  {
    "id": 334,
    "question": "Una empresa desea utilizar instancias de Amazon EC2 para ofrecer un sitio web estático a usuarios de todo el mundo minimizando la latencia. ¿Qué solución cumple con estos requisitos?",
    "options": [
      "Usar instancias EC2 en múltiples ubicaciones periféricas (edge locations).",
      "Usar instancias EC2 en la misma Zona de Disponibilidad pero en diferentes regiones de AWS.",
      "Usar Amazon CloudFront con las instancias EC2 configuradas como origen.",
      "Usar instancias EC2 en la misma Zona de Disponibilidad pero en diferentes cuentas de AWS."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon CloudFront almacena en caché el contenido del sitio web en ubicaciones periféricas globales cercanas a los usuarios, reduciendo drásticamente la latencia."
  },
  {
    "id": 335,
    "question": "Un equipo de investigadores recopilará datos en ubicaciones remotas de todo el mundo, muchas de ellas sin conectividad a Internet, para luego transferirlos a la nube de AWS. ¿Qué servicio de AWS respaldará estos requisitos?",
    "options": [
      "AWS Outposts",
      "AWS Transfer Family",
      "AWS Snow Family",
      "AWS Migration Hub"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Snow Family (Snowcone, Snowball Edge) ofrece dispositivos portátiles y resistentes para recopilar datos sin conexión en campo y enviarlos físicamente a AWS."
  },
  {
    "id": 336,
    "question": "¿Cuáles de las siguientes son ventajas que recibe una empresa al migrar una carga de trabajo de producción local a AWS?",
    "options": [
      "AWS capacita al personal de la empresa en el uso de todos los servicios de AWS de forma gratuita.",
      "AWS gestiona toda la seguridad en la nube.",
      "AWS ofrece soporte gratuito de gestores técnicos de cuentas (TAMs).",
      "AWS ofrece alta disponibilidad.",
      "AWS proporciona economías de escala."
    ],
    "correct": [
      3,
      4
    ],
    "multiple": true,
    "explanation": "Migrar a AWS brinda alta disponibilidad gracias a su infraestructura redundante y economías de escala que reducen los costos unitarios."
  },
  {
    "id": 337,
    "question": "Una empresa ha decidido adoptar infraestructura de Amazon EC2 y desea escalar varios servicios sin estado (stateless) para uso a corto plazo. ¿Qué modelo de precios de EC2 es el MÁS rentable?",
    "options": [
      "Instancias Spot (Spot Instances)",
      "Instancias bajo demanda (On-Demand Instances)",
      "Instancias reservadas (Reserved Instances)",
      "Hosts dedicados (Dedicated Hosts)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las Spot Instances ofrecen hasta un 90% de descuento y son ideales para cargas de trabajo stateless a corto plazo que toleran interrupciones."
  },
  {
    "id": 338,
    "question": "¿Cuáles de las siguientes opciones son beneficios de AWS Trusted Advisor?",
    "options": [
      "Acceso a Amazon Simple Queue Service (Amazon SQS)",
      "Recomendaciones de optimización de costos",
      "Actualización cada hora de las comprobaciones de límites de servicio",
      "Comprobaciones de seguridad",
      "Gestión de aprobaciones de AWS IAM"
    ],
    "correct": [
      1,
      3
    ],
    "multiple": true,
    "explanation": "AWS Trusted Advisor proporciona recomendaciones automatizadas de optimización de costos y comprobaciones de seguridad basadas en mejores prácticas."
  },
  {
    "id": 339,
    "question": "Una empresa desea ahorrar costos archivando datos a los que los usuarios finales ya no acceden con frecuencia. ¿Qué función de Amazon S3 cumplirá con este requisito?",
    "options": [
      "S3 Versioning",
      "S3 Lifecycle",
      "S3 Object Lock",
      "S3 Inventory"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las políticas de S3 Lifecycle automatizan la transición de objetos poco consultados a clases de almacenamiento más económicas como S3 Glacier."
  },
  {
    "id": 340,
    "question": "¿Qué ventaja de la computación en la nube está aplicando una empresa cuando utiliza regiones de AWS para aumentar la disponibilidad de sus aplicaciones a usuarios en diferentes países?",
    "options": [
      "Precios de pago por uso",
      "Previsión de capacidad",
      "Economías de escala",
      "Alcance global (Global reach)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "El alcance global (Global reach) permite desplegar aplicaciones en múltiples regiones geográficas de AWS para acercarlas a usuarios en distintos países."
  },
  {
    "id": 341,
    "question": "Una empresa desea un servicio de AWS para recopilar y procesar 10 TB de datos localmente y transferirlos a AWS, contando con conectividad intermitente. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "AWS Database Migration Service (AWS DMS)",
      "AWS DataSync",
      "AWS Backup",
      "AWS Snowball Edge"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Snowball Edge proporciona almacenamiento y cómputo local en el borde para procesar 10 TB con conectividad intermitente y luego enviar físicamente el dispositivo a AWS."
  },
  {
    "id": 342,
    "question": "¿Cuál de las siguientes opciones es un principio de diseño del AWS Well-Architected Framework para la excelencia operativa en la nube de AWS?",
    "options": [
      "Desplegar globalmente en minutos.",
      "Realizar cambios frecuentes, pequeños y reversibles.",
      "Implementar una base sólida de gestión de identidades y accesos.",
      "Dejar de gastar dinero en infraestructura de hardware para centros de datos."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Realizar cambios frecuentes, pequeños y reversibles reduce el riesgo de despliegue y facilita la recuperación rápida, principio clave de Excelencia Operativa."
  },
  {
    "id": 343,
    "question": "¿Cuál es un beneficio de usar la computación sin servidor (serverless) de AWS?",
    "options": [
      "No se requiere el despliegue ni la gestión de aplicaciones.",
      "La seguridad de la aplicación será administrada completamente por AWS.",
      "No se necesitan monitoreo ni registros (logging).",
      "La gestión de la infraestructura se delega a AWS."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "En la computación serverless, AWS administra el aprovisionamiento, parcheo y escalado de la infraestructura subyacente, permitiendo enfocarse en el código."
  },
  {
    "id": 344,
    "question": "Un desarrollador desea que los usuarios de AWS accedan a los servicios de AWS utilizando credenciales de seguridad temporales. ¿Qué servicio o función debe utilizar?",
    "options": [
      "Políticas de IAM",
      "Grupos de usuarios de IAM",
      "AWS Security Token Service (AWS STS)",
      "AWS IAM Identity Center (AWS Single Sign-On)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS STS emite credenciales de seguridad temporales con privilegios limitados y tiempo de expiración."
  },
  {
    "id": 345,
    "question": "Una empresa global desea utilizar un servicio de seguridad administrado para protegerse contra ataques de inyección SQL y obtener registros detallados del acceso a sus aplicaciones de comercio electrónico. ¿Qué servicio cumplirá con estos requisitos?",
    "options": [
      "AWS Network Firewall",
      "Amazon RDS for SQL Server",
      "Amazon GuardDuty",
      "AWS WAF"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS WAF protege aplicaciones web contra ataques como inyección SQL y XSS en capa 7, además de proporcionar registros detallados de solicitudes."
  },
  {
    "id": 346,
    "question": "Una empresa está migrando su servidor local a una instancia de Amazon EC2 que debe permanecer activa en todo momento durante los próximos 12 meses. ¿Qué opción de precios de EC2 es la MÁS rentable?",
    "options": [
      "Bajo demanda (On-Demand)",
      "Hosts dedicados (Dedicated Hosts)",
      "Instancias Spot (Spot Instances)",
      "Instancias reservadas (Reserved Instances)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Las Reserved Instances a 1 año ofrecen descuentos significativos frente a On-Demand para instancias que deben permanecer activas continuamente."
  },
  {
    "id": 347,
    "question": "¿Cuáles de las siguientes opciones son responsabilidad del cliente según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Mantener la configuración de los dispositivos de infraestructura.",
      "Mantener parches y actualizaciones dentro de la infraestructura de hardware.",
      "Mantener la configuración de los sistemas operativos invitados y las aplicaciones.",
      "Administrar las decisiones relacionadas con las opciones de cifrado.",
      "Mantener el hardware de la infraestructura."
    ],
    "correct": [
      2,
      3
    ],
    "multiple": true,
    "explanation": "El cliente es responsable de configurar los sistemas operativos invitados y aplicaciones, así como de decidir y administrar las opciones de cifrado de sus datos."
  },
  {
    "id": 348,
    "question": "Una empresa desea verificar si la autenticación multifactor (MFA) está habilitada para todos los usuarios dentro de sus cuentas de AWS. ¿Qué servicio o recurso cumplirá con este requisito?",
    "options": [
      "AWS Cost and Usage Report",
      "Informes de credenciales de IAM (IAM credential reports)",
      "AWS Artifact",
      "Informes de Amazon CloudFront"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Los IAM Credential Reports generan un informe CSV con el estado de contraseñas, claves de acceso y dispositivos MFA de todos los usuarios de IAM."
  },
  {
    "id": 349,
    "question": "Una empresa utiliza herramientas y servicios de seguridad de AWS y necesita un servicio para administrar las alertas de seguridad y organizarlas en un único panel. ¿Qué servicio debe usar?",
    "options": [
      "Amazon GuardDuty",
      "Amazon Inspector",
      "Amazon Macie",
      "AWS Security Hub"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Security Hub centraliza, agrega y prioriza alertas y hallazgos de seguridad de múltiples servicios de AWS y socios en un solo panel."
  },
  {
    "id": 350,
    "question": "Una empresa desea ejecutar sus cargas de trabajo en la nube de AWS de forma eficaz, reducir la sobrecarga de gestión y mejorar sus procesos. ¿Qué pilar del AWS Well-Architected Framework representa estos requisitos?",
    "options": [
      "Fiabilidad",
      "Excelencia operativa",
      "Eficiencia del rendimiento",
      "Optimización de costos"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "El pilar de Excelencia Operativa se centra en ejecutar y monitorear sistemas eficazmente y mejorar continuamente los procesos y procedimientos."
  },
  {
    "id": 351,
    "question": "Una empresa utiliza Amazon S3 para almacenar registros que pueden contener información de identificación personal (PII) y desea monitorear todos los buckets en busca de PII y alertar de inmediato sobre vulnerabilidades. ¿Qué servicio cumplirá con estos requisitos?",
    "options": [
      "Amazon GuardDuty",
      "Amazon Detective",
      "Amazon Macie",
      "AWS Shield"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Macie monitorea buckets de S3 utilizando Machine Learning para descubrir datos sensibles (como PII) y alertar sobre riesgos."
  },
  {
    "id": 352,
    "question": "¿Qué servicio de AWS permite a los usuarios descargar informes de seguridad y cumplimiento sobre la infraestructura de AWS bajo demanda?",
    "options": [
      "Amazon GuardDuty",
      "AWS Security Hub",
      "AWS Artifact",
      "AWS Shield"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Artifact es el portal de autoservicio para descargar bajo demanda informes de cumplimiento (SOC, PCI, ISO) y acuerdos de AWS."
  },
  {
    "id": 353,
    "question": "Un auditor externo ha solicitado a una empresa una lista de todos sus usuarios de IAM, incluido el estado de sus credenciales y claves de acceso. ¿Cuál es la forma MÁS sencilla de proporcionar esta información?",
    "options": [
      "Crear una cuenta de usuario de IAM con permisos de administrador para el auditor.",
      "Tomar una captura de pantalla de la página de cada usuario en la AWS Management Console.",
      "Descargar el informe de credenciales de IAM (IAM credential report) y proporcionárselo al auditor.",
      "Descargar el informe de AWS Trusted Advisor y proporcionárselo al auditor."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Descargar el IAM Credential Report (CSV) es la forma más rápida, segura y estructurada de entregar el estado de credenciales de todos los usuarios."
  },
  {
    "id": 354,
    "question": "¿Qué tarea puede realizar una empresa utilizando grupos de seguridad (security groups) en la nube de AWS?",
    "options": [
      "Permitir el acceso a una instancia de Amazon EC2 únicamente a través de un puerto específico.",
      "Denegar el acceso a direcciones IP maliciosas a nivel de subred.",
      "Proteger los datos almacenados en caché por Amazon CloudFront.",
      "Aplicar un firewall sin estado (stateless) a una instancia de Amazon EC2."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Los grupos de seguridad son firewalls con estado (stateful) a nivel de instancia EC2 que permiten definir reglas de acceso por protocolo y puerto específico."
  },
  {
    "id": 355,
    "question": "Una empresa planea ejecutar una carga de trabajo intensiva en cómputo que utiliza unidades de procesamiento gráfico (GPU). ¿Qué tipo de instancia de Amazon EC2 debe utilizar?",
    "options": [
      "Computación acelerada (Accelerated computing)",
      "Optimizadas para cómputo (Compute optimized)",
      "Optimizadas para almacenamiento (Storage optimized)",
      "Uso general (General purpose)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las instancias de computación acelerada (Accelerated computing) incluyen aceleradores de hardware como GPUs para ML, renderizado y cómputo científico."
  },
  {
    "id": 356,
    "question": "¿Cuáles de las siguientes son características de las ACL de red (Network ACLs) en la nube de AWS?",
    "options": [
      "Son sin estado (stateless).",
      "Son con estado (stateful).",
      "Evalúan todas las reglas antes de permitir el tráfico.",
      "Procesan las reglas en orden, comenzando por la regla con el número más bajo.",
      "Operan a nivel de instancia."
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "Las Network ACLs operan a nivel de subred, son sin estado (stateless) y evalúan las reglas en orden numérico ascendente deteniéndose en la primera coincidencia."
  },
  {
    "id": 357,
    "question": "¿Qué capacidades pertenecen a la perspectiva de Plataforma (Platform) del AWS Cloud Adoption Framework (AWS CAF)?",
    "options": [
      "Gestión del rendimiento y la capacidad",
      "Ingeniería de datos (Data engineering)",
      "Integración continua y entrega continua (CI/CD)",
      "Protección de la infraestructura",
      "Gestión de cambios y lanzamientos"
    ],
    "correct": [
      1,
      2
    ],
    "multiple": true,
    "explanation": "Ingeniería de datos (Data engineering) y CI/CD son capacidades clave dentro de la perspectiva de Plataforma del AWS CAF."
  },
  {
    "id": 358,
    "question": "Según el modelo de responsabilidad compartida de AWS, ¿para cuál de los siguientes el cliente es responsable de aplicar las últimas actualizaciones y parches de seguridad?",
    "options": [
      "Amazon DynamoDB",
      "Instancias de Amazon EC2",
      "Instancias de Amazon RDS",
      "Amazon S3"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "En instancias de Amazon EC2 (IaaS), el cliente es responsable de aplicar parches y actualizaciones al sistema operativo invitado y a sus aplicaciones."
  },
  {
    "id": 359,
    "question": "¿Qué clase de almacenamiento de Amazon S3 es MÁS rentable para patrones de acceso desconocidos?",
    "options": [
      "S3 Standard",
      "S3 Standard-Infrequent Access (S3 Standard-IA)",
      "S3 One Zone-Infrequent Access (S3 One Zone-IA)",
      "S3 Intelligent-Tiering"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "S3 Intelligent-Tiering mueve automáticamente los objetos entre niveles de acceso frecuente e infrecuente según los cambios en los patrones de acceso."
  },
  {
    "id": 360,
    "question": "¿Qué opciones son capacidades de la perspectiva de Seguridad (Security) del AWS Cloud Adoption Framework (AWS CAF)?",
    "options": [
      "Observabilidad",
      "Gestión de incidentes y problemas",
      "Respuesta a incidentes (Incident response)",
      "Protección de la infraestructura (Infrastructure protection)",
      "Disponibilidad y continuidad"
    ],
    "correct": [
      2,
      3
    ],
    "multiple": true,
    "explanation": "Respuesta a incidentes y Protección de la infraestructura son capacidades fundamentales de la perspectiva de Seguridad del AWS CAF."
  },
  {
    "id": 361,
    "question": "Una empresa tiene una política administrada de IAM que no otorga los permisos necesarios para que los usuarios realicen las tareas requeridas. ¿Cómo se puede resolver esto?",
    "options": [
      "Habilitar AWS Shield Advanced.",
      "Crear una política personalizada de IAM (custom IAM policy).",
      "Usar una regla administrada de WAF de terceros desde AWS Marketplace.",
      "Usar AWS KMS para crear una clave administrada por el cliente."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Crear una política personalizada de IAM permite definir exactamente los permisos necesarios siguiendo el principio de privilegio mínimo."
  },
  {
    "id": 362,
    "question": "¿Quién es responsable de administrar las claves de acceso y claves secretas de los usuarios de IAM según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Las claves de acceso y secretas de IAM son estáticas, por lo que no es necesario rotarlas.",
      "El cliente es responsable de rotar las claves.",
      "AWS rotará las claves siempre que sea necesario.",
      "El equipo de AWS Support rotará las claves cuando el cliente lo solicite."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La gestión y rotación periódica de las credenciales y claves de acceso de IAM es responsabilidad exclusiva del cliente."
  },
  {
    "id": 363,
    "question": "Una empresa necesita ejecutar un firewall de terceros preinstalado en una instancia de Amazon EC2. ¿Qué servicio o función de AWS puede proporcionar esta solución?",
    "options": [
      "ACL de red (Network ACLs)",
      "Grupos de seguridad (Security groups)",
      "AWS Marketplace",
      "AWS Trusted Advisor"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Marketplace ofrece imágenes preconfiguradas (AMIs) de firewalls y software de seguridad de terceros listas para lanzar en EC2."
  },
  {
    "id": 364,
    "question": "¿Qué beneficio de la nube de AWS le brinda a una empresa la capacidad de desplegar rápidamente recursos en la nube para acceder a infraestructura de cómputo, almacenamiento y bases de datos en cuestión de minutos?",
    "options": [
      "Elasticidad",
      "Ahorro de costos",
      "Agilidad",
      "Fiabilidad"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "La agilidad (Agility) permite aprovisionar recursos de TI en minutos en lugar de semanas, acelerando la experimentación y la innovación."
  },
  {
    "id": 365,
    "question": "¿Cuál de las siguientes opciones es enteramente responsabilidad de AWS según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Concienciación y formación en seguridad",
      "Desarrollo de una política de contraseñas de IAM",
      "Aplicación de parches al sistema operativo invitado",
      "Controles físicos y ambientales"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Los controles físicos y ambientales de los centros de datos (seguridad física, energía, refrigeración) son responsabilidad exclusiva de AWS."
  },
  {
    "id": 366,
    "question": "¿Cuál de las siguientes es una característica del usuario raíz (root user) de una cuenta de AWS?",
    "options": [
      "El usuario raíz es el único usuario que puede configurarse con MFA.",
      "El usuario raíz es el único usuario que puede acceder a la AWS Management Console.",
      "El usuario raíz es la primera identidad de inicio de sesión disponible cuando se crea una cuenta de AWS.",
      "El usuario raíz tiene una contraseña que no se puede cambiar."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El usuario raíz es la identidad inicial creada automáticamente al abrir una cuenta de AWS, con acceso sin restricciones."
  },
  {
    "id": 367,
    "question": "Una instancia de Amazon EC2 utilizada previamente para desarrollo es inaccesible y ya no aparece en la AWS Management Console. ¿Qué servicio de AWS se debe usar para determinar qué acción la hizo inaccesible?",
    "options": [
      "Amazon CloudWatch Logs",
      "AWS Security Hub",
      "Amazon Inspector",
      "AWS CloudTrail"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra todas las llamadas a la API, permitiendo auditar quién detuvo o terminó la instancia EC2 y cuándo ocurrió."
  },
  {
    "id": 368,
    "question": "Los desarrolladores de aplicaciones de una empresa necesitan aprovisionar y administrar rápidamente servicios de AWS mediante scripts. ¿Qué oferta de AWS deben utilizar?",
    "options": [
      "AWS CLI",
      "AWS CodeBuild",
      "AWS Cloud Adoption Framework (AWS CAF)",
      "AWS Systems Manager Session Manager"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "La AWS CLI permite interactuar con los servicios de AWS y automatizar su aprovisionamiento mediante comandos y scripts."
  },
  {
    "id": 369,
    "question": "Una empresa desea migrar datos no estructurados a AWS de forma segura con cifrado en tránsito y validación de datos de extremo a extremo. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "AWS Application Migration Service",
      "Amazon Elastic File System (Amazon EFS)",
      "AWS DataSync",
      "AWS Migration Hub"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS DataSync automatiza y acelera la transferencia de datos no estructurados hacia AWS con cifrado TLS en tránsito y validación de integridad."
  },
  {
    "id": 370,
    "question": "Un equipo de desarrollo desea desplegar múltiples entornos de prueba para una aplicación de manera rápida y repetible. ¿Qué servicio de AWS debe usar el equipo?",
    "options": [
      "Amazon EC2",
      "AWS CloudFormation",
      "Amazon QuickSight",
      "Amazon Elastic Container Service (Amazon ECS)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS CloudFormation utiliza plantillas de infraestructura como código para crear entornos idénticos de forma rápida y repetible."
  },
  {
    "id": 371,
    "question": "Una empresa desea implementar rápidamente un pipeline de integración continua y entrega continua (CI/CD). ¿Qué servicio de AWS cumplirá con este requisito?",
    "options": [
      "AWS Config",
      "Amazon Cognito",
      "AWS DataSync",
      "AWS CodeStar"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS CodeStar ofrece una interfaz unificada y plantillas preconfiguradas para crear y gestionar rápidamente pipelines de CI/CD en AWS."
  },
  {
    "id": 372,
    "question": "¿Qué modelo de despliegue en la nube de AWS utiliza AWS Outposts como parte de la infraestructura de despliegue de aplicaciones?",
    "options": [
      "Local (On-premises)",
      "Sin servidor (Serverless)",
      "Nativo de la nube (Cloud-native)",
      "Híbrido (Hybrid)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Outposts extiende la infraestructura y servicios de AWS a centros de datos locales para crear un modelo de nube híbrida."
  },
  {
    "id": 373,
    "question": "¿Cuál de los siguientes es un servicio de base de datos de grafos completamente administrado en AWS?",
    "options": [
      "Amazon Aurora",
      "Amazon FSx",
      "Amazon DynamoDB",
      "Amazon Neptune"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon Neptune es un servicio de base de datos de grafos completamente administrado diseñado para conjuntos de datos altamente conectados."
  },
  {
    "id": 374,
    "question": "¿Qué servicio de AWS podría usar un administrador para proporcionar entornos de escritorio virtual para varios empleados?",
    "options": [
      "AWS Organizations",
      "AWS Fargate",
      "AWS WAF",
      "AWS WorkSpaces"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon WorkSpaces es un servicio administrado de escritorios virtuales (DaaS) para proporcionar entornos Windows o Linux a los empleados."
  },
  {
    "id": 375,
    "question": "¿Qué servicio o función de AWS brinda a los usuarios la capacidad de capturar información sobre el tráfico de red en una VPC?",
    "options": [
      "VPC Flow Logs",
      "Amazon Inspector",
      "Tablas de enrutamiento de VPC",
      "AWS CloudTrail"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "VPC Flow Logs captura metadatos del tráfico IP entrante y saliente en las interfaces de red de una VPC."
  },
  {
    "id": 376,
    "question": "¿Qué tipo de almacenamiento de AWS es efímero y se elimina cuando se detiene o termina una instancia de Amazon EC2?",
    "options": [
      "Amazon Elastic Block Store (Amazon EBS)",
      "Almacén de instancias de Amazon EC2 (Amazon EC2 instance store)",
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon S3"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon EC2 Instance Store proporciona almacenamiento en bloque temporal físicamente conectado al host; los datos se pierden si la instancia se detiene o termina."
  },
  {
    "id": 377,
    "question": "Una empresa desea proporcionar acceso a recursos compartidos de archivos de Windows en AWS desde sus cargas de trabajo locales sin aprovisionar infraestructura adicional en su centro de datos. ¿Qué servicio cumplirá con estos requisitos?",
    "options": [
      "Amazon FSx File Gateway",
      "AWS DataSync",
      "Amazon S3",
      "AWS Snow Family"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon FSx File Gateway proporciona acceso de baja latencia con caché local a sistemas de archivos Amazon FSx for Windows File Server desde entornos locales."
  },
  {
    "id": 378,
    "question": "Una empresa desea almacenamiento duradero para contenido estático e infraestructura de almacenamiento infinitamente escalable al menor costo. ¿Qué servicio de AWS debe elegir?",
    "options": [
      "Amazon Elastic Block Store (Amazon EBS)",
      "Amazon S3",
      "AWS Storage Gateway",
      "Amazon Elastic File System (Amazon EFS)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon S3 ofrece almacenamiento de objetos altamente duradero (11 nueves), escalable prácticamente sin límite y muy rentable para contenido estático."
  },
  {
    "id": 379,
    "question": "Una empresa de comercio electrónico desea utilizar Amazon EC2 Auto Scaling para agregar y eliminar instancias EC2 según la utilización de CPU. ¿Qué servicio o función de AWS puede iniciar una acción de Auto Scaling?",
    "options": [
      "Amazon Simple Queue Service (Amazon SQS)",
      "Amazon Simple Notification Service (Amazon SNS)",
      "AWS Systems Manager",
      "Alarma de Amazon CloudWatch (Amazon CloudWatch alarm)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Una alarma de Amazon CloudWatch monitorea métricas como la utilización de CPU y dispara políticas de Amazon EC2 Auto Scaling al cruzar un umbral."
  },
  {
    "id": 380,
    "question": "Una empresa desea transformar su fuerza laboral atrayendo y desarrollando un equipo diverso, inclusivo y con fluidez digital. ¿Qué perspectiva del AWS Cloud Adoption Framework (AWS CAF) cumplirá con estos requisitos?",
    "options": [
      "Negocio (Business)",
      "Personas (People)",
      "Plataforma (Platform)",
      "Operaciones (Operations)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La perspectiva de Personas (People) del AWS CAF se enfoca en el desarrollo de habilidades, cultura, capacitación y transformación de la fuerza laboral."
  },
  {
    "id": 381,
    "question": "Una empresa desea mover sus bases de datos locales a servicios de bases de datos administrados en la nube mediante un proceso de migración simplificado. ¿Qué servicio o herramienta de AWS puede ayudar?",
    "options": [
      "AWS Storage Gateway",
      "AWS Application Migration Service",
      "AWS DataSync",
      "AWS Database Migration Service (AWS DMS)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS DMS simplifica y automatiza la migración de bases de datos locales hacia servicios administrados de AWS con mínimo tiempo de inactividad."
  },
  {
    "id": 382,
    "question": "Una empresa necesita un servidor de archivos completamente administrado que admita de forma nativa cargas de trabajo y sistemas de archivos de Microsoft, así como el protocolo SMB. ¿Qué servicio de AWS debe utilizar?",
    "options": [
      "Amazon Elastic File System (Amazon EFS)",
      "Amazon FSx for Lustre",
      "Amazon FSx for Windows File Server",
      "Amazon Elastic Block Store (Amazon EBS)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon FSx for Windows File Server ofrece almacenamiento de archivos Windows completamente administrado con soporte nativo para SMB y Active Directory."
  },
  {
    "id": 383,
    "question": "Una empresa almacena informes mensuales en archivos CSV dentro de un bucket de Amazon S3. Un desarrollador desea escribir una consulta sencilla para leer todos los archivos y generar un informe resumido con la MENOR carga operativa. ¿Qué servicio o función debe usar?",
    "options": [
      "Amazon S3 Select",
      "Amazon Athena",
      "Amazon Redshift",
      "Amazon EC2"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Athena es un servicio de consultas SQL sin servidor que permite analizar múltiples archivos CSV directamente en Amazon S3 sin administrar servidores."
  },
  {
    "id": 384,
    "question": "¿Qué función de AWS proporciona una plataforma gratuita para que los usuarios se unan a grupos comunitarios, hagan preguntas, encuentren respuestas y lean artículos generados por la comunidad sobre mejores prácticas?",
    "options": [
      "AWS Knowledge Center",
      "AWS re:Post",
      "AWS IQ",
      "AWS Enterprise Support"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS re:Post es la plataforma comunitaria gratuita de preguntas y respuestas y artículos técnicos impulsada por usuarios y expertos de AWS."
  },
  {
    "id": 385,
    "question": "Una empresa necesita buscar texto dentro de documentos almacenados en Amazon S3. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "Amazon Kendra",
      "Amazon Rekognition",
      "Amazon Polly",
      "Amazon Lex"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon Kendra es un servicio de búsqueda empresarial inteligente impulsado por Machine Learning que indexa y busca texto dentro de documentos en S3."
  },
  {
    "id": 386,
    "question": "¿Qué servicios de AWS hacen uso de ubicaciones periféricas globales (global edge locations)?",
    "options": [
      "AWS Fargate",
      "Amazon CloudFront",
      "AWS Global Accelerator",
      "AWS Wavelength",
      "Amazon VPC"
    ],
    "correct": [
      1,
      2
    ],
    "multiple": true,
    "explanation": "Amazon CloudFront y AWS Global Accelerator utilizan la red global de ubicaciones periféricas de AWS para reducir la latencia y mejorar el rendimiento."
  },
  {
    "id": 387,
    "question": "Un usuario necesita una base de datos relacional pero no tiene recursos para administrar el hardware, la resiliencia ni la replicación. ¿Qué opción de servicio de AWS cumple con sus requisitos?",
    "options": [
      "Ejecutar MySQL en Amazon Elastic Container Service (Amazon ECS).",
      "Ejecutar MySQL en Amazon EC2.",
      "Elegir Amazon RDS for MySQL.",
      "Elegir Amazon ElastiCache for Redis."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon RDS for MySQL es un servicio de base de datos relacional administrado donde AWS gestiona el hardware, copias de seguridad, parches y replicación."
  },
  {
    "id": 388,
    "question": "Una empresa necesita desplegar aplicaciones en la nube de AWS lo más rápido posible minimizando la complejidad relacionada con la gestión de recursos de AWS. ¿Qué servicio debe usar?",
    "options": [
      "AWS Config",
      "AWS Elastic Beanstalk",
      "Amazon EC2",
      "Amazon Personalize"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Elastic Beanstalk automatiza el aprovisionamiento, despliegue, balanceo de carga y escalado de aplicaciones a partir del código subido."
  },
  {
    "id": 389,
    "question": "¿Qué mecanismo permite a los desarrolladores acceder a los servicios de AWS directamente desde el código de una aplicación?",
    "options": [
      "AWS Software Development Kit (AWS SDK)",
      "AWS Management Console",
      "AWS CodePipeline",
      "AWS Config"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Los AWS SDKs ofrecen bibliotecas en diversos lenguajes de programación para invocar APIs de servicios de AWS directamente desde el código."
  },
  {
    "id": 390,
    "question": "Una empresa está migrando a la nube de AWS y desea comprender e identificar posibles configuraciones erróneas de seguridad o comportamientos inesperados para priorizar controles de protección. ¿Qué capacidad de la perspectiva de Seguridad del AWS CAF cumple con estos requisitos?",
    "options": [
      "Gestión de identidades y accesos",
      "Detección de amenazas (Threat detection)",
      "Ingeniería de plataformas",
      "Gestión de disponibilidad y continuidad"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La capacidad de Detección de amenazas (Threat detection) en la perspectiva de Seguridad del AWS CAF permite identificar configuraciones erróneas y comportamientos anómalos."
  },
  {
    "id": 391,
    "question": "Una empresa desea establecer una conexión de red privada entre AWS y su red corporativa. ¿Qué servicio o función de AWS cumplirá con este requisito?",
    "options": [
      "Amazon Connect",
      "Amazon Route 53",
      "AWS Direct Connect",
      "Emparejamiento de VPC (VPC peering)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Direct Connect establece una conexión de red física privada y dedicada entre la red corporativa local y AWS."
  },
  {
    "id": 392,
    "question": "¿Qué servicios o funciones de AWS permiten a los usuarios crear una conexión de red entre dos VPC?",
    "options": [
      "Puntos de enlace de VPC (VPC endpoints)",
      "Amazon Route 53",
      "Emparejamiento de VPC (VPC peering)",
      "AWS Direct Connect",
      "AWS Transit Gateway"
    ],
    "correct": [
      2,
      4
    ],
    "multiple": true,
    "explanation": "VPC Peering conecta directamente dos VPC, mientras que AWS Transit Gateway actúa como un hub central para interconectar múltiples VPC."
  },
  {
    "id": 393,
    "question": "¿Qué servicio de AWS convierte texto en voces realistas?",
    "options": [
      "Amazon Transcribe",
      "Amazon Rekognition",
      "Amazon Polly",
      "Amazon Textract"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Polly utiliza aprendizaje profundo para convertir texto en voz natural y realista en múltiples idiomas."
  },
  {
    "id": 394,
    "question": "Una empresa desea utilizar pilas de aplicaciones (application stacks) e instancias preconfiguradas para ejecutar una carga de trabajo en la nube de AWS. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "Amazon Lightsail",
      "Amazon Athena",
      "AWS Outposts",
      "Amazon EC2"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon Lightsail ofrece servidores privados virtuales (VPS) preconfigurados con pilas de aplicaciones (WordPress, LAMP, Node.js) a un precio mensual fijo."
  },
  {
    "id": 395,
    "question": "¿Qué servicios de AWS son compatibles con Savings Plans?",
    "options": [
      "Amazon EC2",
      "Amazon RDS",
      "Amazon SageMaker",
      "Amazon Redshift",
      "Amazon DynamoDB"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "Savings Plans aplica descuentos a servicios de cómputo como Amazon EC2, AWS Lambda, AWS Fargate y Amazon SageMaker."
  },
  {
    "id": 396,
    "question": "¿Qué servicio o herramienta de AWS puede proporcionar recomendaciones de ajuste de tamaño (rightsizing) para recursos de Amazon EC2 sin costo adicional?",
    "options": [
      "AWS Well-Architected Tool",
      "Amazon CloudWatch",
      "AWS Cost Explorer",
      "Amazon S3 analytics"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Cost Explorer incluye recomendaciones gratuitas de rightsizing para identificar instancias EC2 infrautilizadas o sobredimensionadas."
  },
  {
    "id": 397,
    "question": "Una empresa opera un almacén de datos (data warehouse) a escala de petabytes para analizar sus datos y desea una solución que no requiera administración manual de hardware y software. ¿Qué servicio cumplirá con estos requisitos?",
    "options": [
      "Amazon DocumentDB (compatible con MongoDB)",
      "Amazon Redshift",
      "Amazon Neptune",
      "Amazon ElastiCache"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Redshift es un servicio de almacén de datos completamente administrado a escala de petabytes diseñado para análisis OLAP."
  },
  {
    "id": 398,
    "question": "Una biblioteca desea automatizar la clasificación de libros electrónicos en función de su contenido. ¿Qué servicio de AWS debe utilizar?",
    "options": [
      "Amazon Redshift",
      "Amazon CloudSearch",
      "Amazon Comprehend",
      "Amazon Aurora"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Comprehend es un servicio de procesamiento de lenguaje natural (NLP) que analiza texto para clasificar documentos, detectar temas, entidades y sentimientos."
  },
  {
    "id": 399,
    "question": "¿Qué tarea es responsabilidad de AWS según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Cifrado de datos de la aplicación",
      "Autenticación de usuarios de la aplicación",
      "Protección de la infraestructura física de red",
      "Configuración de firewalls"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS es responsable de la seguridad DE la nube, lo que incluye la protección de la infraestructura física de red y los centros de datos."
  },
  {
    "id": 400,
    "question": "¿Qué opciones son fases recomendadas del recorrido de transformación en la nube del AWS Cloud Adoption Framework (AWS CAF)?",
    "options": [
      "Fase Envision (Visualizar)",
      "Fase Align (Alinear)",
      "Fase Assess (Evaluar)",
      "Fase Mobilize (Movilizar)",
      "Fase Migrate and modernize (Migrar y modernizar)"
    ],
    "correct": [
      0,
      1
    ],
    "multiple": true,
    "explanation": "Las fases del recorrido de transformación del AWS CAF son Envision, Align, Launch y Scale."
  },
  {
    "id": 401,
    "question": "Una empresa desea generar una lista de usuarios de IAM y ver el estado de sus credenciales, como contraseñas, claves de acceso y dispositivos MFA. ¿Qué servicio o función cumplirá con estos requisitos?",
    "options": [
      "Informe de credenciales de IAM (IAM credential report)",
      "AWS IAM Identity Center (AWS Single Sign-On)",
      "AWS Identity and Access Management Access Analyzer",
      "AWS Cost and Usage Report"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "El IAM Credential Report genera un archivo CSV descargable con el estado de contraseñas, claves de acceso y dispositivos MFA de todos los usuarios."
  },
  {
    "id": 402,
    "question": "Una empresa diseña sus cargas de trabajo de AWS para que los componentes puedan actualizarse regularmente y los cambios se realicen en pequeños incrementos reversibles. ¿Qué pilar del AWS Well-Architected Framework respalda este diseño?",
    "options": [
      "Seguridad",
      "Eficiencia del rendimiento",
      "Excelencia operativa",
      "Fiabilidad"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Realizar cambios pequeños, frecuentes y reversibles es un principio fundamental del pilar de Excelencia Operativa."
  },
  {
    "id": 403,
    "question": "Una empresa desea rastrear etiquetas (tags), buckets y prefijos para sus objetos de Amazon S3. ¿Qué función de S3 cumplirá con este requisito?",
    "options": [
      "Informe de inventario de S3 (S3 Inventory report)",
      "S3 Lifecycle",
      "S3 Versioning",
      "S3 ACLs"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "S3 Inventory genera informes programados (CSV, ORC o Parquet) con la lista de objetos y sus metadatos, incluidos tags, nombres de bucket y prefijos."
  },
  {
    "id": 404,
    "question": "Una empresa desea permitir que los usuarios se autentiquen y autoricen en múltiples cuentas de AWS utilizando un único conjunto de credenciales. ¿Qué servicio o recurso de AWS cumplirá con este requisito?",
    "options": [
      "AWS Organizations",
      "Usuario de IAM",
      "AWS IAM Identity Center (AWS Single Sign-On)",
      "AWS Control Tower"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS IAM Identity Center (antes AWS SSO) centraliza el inicio de sesión único (SSO) en múltiples cuentas de AWS y aplicaciones en la nube."
  },
  {
    "id": 405,
    "question": "Una empresa creó una instancia de Amazon EC2 y desea controlar el tráfico de red entrante y saliente a nivel de instancia. ¿Qué recurso o servicio de AWS cumplirá con este requisito?",
    "options": [
      "AWS Shield",
      "Grupos de seguridad (Security groups)",
      "Network Access Analyzer",
      "Puntos de enlace de VPC (VPC endpoints)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Los grupos de seguridad actúan como firewalls virtuales con estado a nivel de instancia EC2."
  },
  {
    "id": 406,
    "question": "Una empresa desea utilizar la nube de AWS para desplegar una aplicación globalmente. ¿Qué modelo de despliegue arquitectónico debe utilizar?",
    "options": [
      "Multirregión (Multi-Region)",
      "Región única (Single-Region)",
      "Multi-AZ",
      "Single-AZ"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Un despliegue Multi-Region distribuye la aplicación en múltiples regiones geográficas de AWS para lograr alcance global, baja latencia y recuperación ante desastres."
  },
  {
    "id": 407,
    "question": "Una empresa desea utilizar una interfaz web para interactuar con varios servicios de AWS. ¿Qué servicio o recurso de AWS cumplirá con este requisito?",
    "options": [
      "AWS CloudShell",
      "AWS Marketplace",
      "AWS Management Console",
      "AWS CLI"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Management Console es la interfaz web gráfica oficial para acceder, configurar y administrar los servicios de AWS."
  },
  {
    "id": 408,
    "question": "Una empresa está migrando sus aplicaciones locales a AWS y desea asegurarse de que se les asignen únicamente los permisos mínimos necesarios para realizar sus operaciones. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "AWS Identity and Access Management (IAM)",
      "Amazon CloudWatch",
      "Amazon Macie",
      "Amazon GuardDuty"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS IAM permite definir políticas granulares para aplicar el principio de privilegio mínimo a usuarios, grupos, roles y aplicaciones."
  },
  {
    "id": 409,
    "question": "¿Qué opciones son capacidades de la perspectiva de Gobernanza (Governance) del AWS Cloud Adoption Framework (AWS CAF)?",
    "options": [
      "Gestión de identidades y accesos",
      "Gestión financiera en la nube (Cloud financial management)",
      "Gestión de la cartera de aplicaciones (Application portfolio management)",
      "Gestión de la innovación",
      "Gestión de productos"
    ],
    "correct": [
      1,
      2
    ],
    "multiple": true,
    "explanation": "La Gestión financiera en la nube y la Gestión de la cartera de aplicaciones pertenecen a la perspectiva de Gobernanza del AWS CAF."
  },
  {
    "id": 410,
    "question": "¿Qué servicio de AWS proporciona una ubicación única para rastrear el progreso de las migraciones de aplicaciones?",
    "options": [
      "AWS Application Discovery Service",
      "AWS Application Migration Service",
      "AWS Service Catalog",
      "AWS Migration Hub"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Migration Hub proporciona un panel centralizado para rastrear el estado y progreso de migraciones de aplicaciones y bases de datos."
  },
  {
    "id": 411,
    "question": "Una empresa lanzó una instancia de Amazon EC2 con la última AMI de Amazon Linux 2. ¿Qué acciones puede tomar un administrador de sistemas para conectarse a la instancia EC2?",
    "options": [
      "Usar Amazon EC2 Instance Connect.",
      "Usar una conexión de Protocolo de Escritorio Remoto (RDP).",
      "Usar AWS Batch.",
      "Usar AWS Systems Manager Session Manager.",
      "Usar Amazon Connect."
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "Para conectarse a instancias Linux en EC2 se puede usar Amazon EC2 Instance Connect (SSH temporal) o AWS Systems Manager Session Manager (sin abrir puertos SSH)."
  },
  {
    "id": 412,
    "question": "¿Qué concepto de arquitectura describe la capacidad de desplegar recursos bajo demanda y liberarlos cuando ya no se necesitan?",
    "options": [
      "Alta disponibilidad",
      "Arquitectura desacoplada",
      "Resiliencia",
      "Elasticidad"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "La elasticidad es la capacidad de aprovisionar recursos dinámicamente según la demanda y liberarlos cuando dejan de necesitarse."
  },
  {
    "id": 413,
    "question": "¿Qué tarea requiere que un usuario inicie sesión como el usuario raíz (root user) de la cuenta de AWS?",
    "options": [
      "La eliminación de usuarios de IAM",
      "La eliminación (cierre) de una cuenta de AWS",
      "La creación de una organización en AWS Organizations",
      "La eliminación de instancias de Amazon EC2"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Cerrar o eliminar una cuenta de AWS es una operación exclusiva reservada al usuario raíz de la cuenta."
  },
  {
    "id": 414,
    "question": "¿Qué ofrece la clase de almacenamiento Amazon S3 Intelligent-Tiering?",
    "options": [
      "Flexibilidad de pago al reservar capacidad de almacenamiento",
      "Retención a largo plazo copiando datos a un volumen cifrado de Amazon EBS",
      "Ahorro automático de costos al mover objetos entre niveles según cambios en los patrones de acceso",
      "Almacenamiento seguro, duradero y de menor costo exclusivo para archivo"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "S3 Intelligent-Tiering optimiza costos automáticamente moviendo objetos entre niveles de acceso frecuente, infrecuente y archivo según su uso."
  },
  {
    "id": 415,
    "question": "Una empresa necesita instancias de Amazon EC2 para una carga de trabajo que puede tolerar interrupciones. ¿Qué opción de compra cumple con este requisito con el MAYOR descuento en comparación con los precios On-Demand?",
    "options": [
      "Instancias Spot (Spot Instances)",
      "Instancias reservadas convertibles (Convertible Reserved Instances)",
      "Instancias reservadas estándar (Standard Reserved Instances)",
      "Hosts dedicados (Dedicated Hosts)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las Spot Instances ofrecen los mayores descuentos (hasta 90% frente a On-Demand) para cargas de trabajo tolerantes a interrupciones."
  },
  {
    "id": 416,
    "question": "Una empresa planea migrar a la nube de AWS y desea identificar resultados empresariales medibles que expliquen el valor de su decisión de migrar. ¿Qué fase del recorrido de transformación en la nube incluye estas actividades?",
    "options": [
      "Envision (Visualizar)",
      "Align (Alinear)",
      "Scale (Escalar)",
      "Launch (Lanzar)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "La fase Envision del AWS CAF se enfoca en definir objetivos y resultados empresariales medibles (KPIs) para demostrar el valor de migrar a la nube."
  },
  {
    "id": 417,
    "question": "¿Qué servicio o componente de AWS permite que el tráfico entrante de Internet acceda a una VPC?",
    "options": [
      "Internet gateway",
      "NAT gateway",
      "AWS WAF",
      "Emparejamiento de VPC (VPC peering)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Un Internet Gateway (IGW) habilita la comunicación bidireccional (incluido el tráfico entrante) entre Internet público y una Amazon VPC."
  },
  {
    "id": 418,
    "question": "¿Qué servicio de AWS pueden utilizar las empresas para crear infraestructura a partir de código?",
    "options": [
      "Amazon Elastic Kubernetes Service (Amazon EKS)",
      "AWS Outposts",
      "AWS CodePipeline",
      "AWS CloudFormation"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS CloudFormation permite definir y aprovisionar infraestructura como código (IaC) mediante plantillas YAML o JSON."
  },
  {
    "id": 419,
    "question": "¿Cuál de las siguientes pautas es un principio de diseño bien diseñado (Well-Architected) para construir aplicaciones en la nube?",
    "options": [
      "Mantener los datos estáticos más cerca de los recursos de cómputo.",
      "Aprovisionar recursos para la capacidad máxima.",
      "Diseñar para la recuperación automática ante fallos.",
      "Usar componentes fuertemente acoplados."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Diseñar para la recuperación automática ante fallos es un principio clave del pilar de Fiabilidad del AWS Well-Architected Framework."
  },
  {
    "id": 420,
    "question": "Una empresa necesita mover 75 petabytes de datos desde sus centros de datos locales a AWS. ¿Qué servicio de AWS debe usar para cumplir estos requisitos de la manera MÁS rentable?",
    "options": [
      "AWS Snowball Edge Storage Optimized",
      "AWS Snowmobile",
      "AWS Direct Connect",
      "AWS Storage Gateway"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Snowmobile permite transportar físicamente hasta 100 PB por unidad, siendo la opción más eficiente y rentable para migrar 75 PB."
  },
  {
    "id": 421,
    "question": "¿Cuáles de las siguientes opciones son pilares del AWS Well-Architected Framework?",
    "options": [
      "Escalabilidad de recursos",
      "Eficiencia del rendimiento",
      "Elasticidad del sistema",
      "Desarrollo ágil",
      "Excelencia operativa"
    ],
    "correct": [
      1,
      4
    ],
    "multiple": true,
    "explanation": "Eficiencia del rendimiento y Excelencia operativa son pilares oficiales del AWS Well-Architected Framework."
  },
  {
    "id": 422,
    "question": "Una empresa necesita conectar su centro de datos local a la nube de AWS mediante una conexión dedicada de baja latencia con rendimiento de red constante. ¿Qué servicio de AWS cumplirá con estos requisitos?",
    "options": [
      "AWS Global Accelerator",
      "Amazon CloudFront",
      "AWS Direct Connect",
      "AWS Managed VPN"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Direct Connect proporciona una conexión física dedicada con baja latencia y rendimiento de red predecible sin pasar por Internet público."
  },
  {
    "id": 423,
    "question": "¿Qué principios de diseño debe aplicar una empresa a sus cargas de trabajo en la nube de AWS para maximizar la sostenibilidad y minimizar el impacto ambiental?",
    "options": [
      "Maximizar la utilización de las instancias de Amazon EC2.",
      "Minimizar la utilización de las instancias de Amazon EC2.",
      "Minimizar el uso de servicios administrados.",
      "Forzar reinstalaciones frecuentes de aplicaciones por parte de los usuarios.",
      "Reducir la necesidad de que los usuarios reinstalen aplicaciones."
    ],
    "correct": [
      0,
      4
    ],
    "multiple": true,
    "explanation": "Maximizar la utilización de instancias EC2 y reducir reinstalaciones innecesarias de aplicaciones minimizan el consumo energético y la huella ambiental."
  },
  {
    "id": 424,
    "question": "¿De qué maneras la nube de AWS ofrece un menor costo total de propiedad (TCO) de recursos informáticos que los centros de datos locales?",
    "options": [
      "AWS reemplaza los gastos de capital iniciales por costos de pago por uso.",
      "AWS está diseñado para alta disponibilidad, lo que elimina el tiempo de inactividad del usuario.",
      "AWS elimina por completo la necesidad de personal de TI local.",
      "AWS utiliza economías de escala para reducir continuamente los precios.",
      "AWS ofrece un único modelo de precios para instancias de Amazon EC2."
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "AWS reduce el TCO reemplazando inversiones iniciales (CapEx) por pago por uso (OpEx) y transfiriendo ahorros gracias a sus economías de escala."
  },
  {
    "id": 425,
    "question": "Una empresa desea desplegar algunos recursos en AWS, pero por requisitos normativos los datos deben permanecer locales (on-premises) con baja latencia entre AWS y los recursos locales. ¿Qué servicio o función debe usar?",
    "options": [
      "AWS Local Zones",
      "Zonas de disponibilidad (Availability Zones)",
      "AWS Outposts",
      "AWS Wavelength Zones"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Outposts lleva hardware y servicios de AWS directamente al centro de datos del cliente, cumpliendo requisitos de residencia de datos y baja latencia."
  },
  {
    "id": 426,
    "question": "¿Cuáles de los siguientes servicios de AWS son sin servidor (serverless)?",
    "options": [
      "AWS Outposts",
      "Amazon EC2",
      "Amazon Elastic Kubernetes Service (Amazon EKS)",
      "AWS Fargate",
      "AWS Lambda"
    ],
    "correct": [
      3,
      4
    ],
    "multiple": true,
    "explanation": "AWS Fargate (contenedores sin servidor) y AWS Lambda (funciones sin servidor) abstraen por completo la gestión de servidores."
  },
  {
    "id": 427,
    "question": "Cuando un usuario desea utilizar sus licencias de software existentes por socket, por núcleo o por máquina virtual para un servidor Microsoft Windows en AWS, ¿qué tipo de instancia de Amazon EC2 se requiere?",
    "options": [
      "Instancias Spot (Spot Instances)",
      "Instancias dedicadas (Dedicated Instances)",
      "Hosts dedicados (Dedicated Hosts)",
      "Instancias reservadas (Reserved Instances)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Los Dedicated Hosts ofrecen un servidor físico exclusivo con visibilidad de sockets y núcleos físicos para cumplir con licencias BYOL."
  },
  {
    "id": 428,
    "question": "Un arquitecto de soluciones necesita mantener una flota de instancias de Amazon EC2 para que cualquier instancia dañada sea reemplazada automáticamente por una nueva. ¿Qué servicio de AWS debe usar?",
    "options": [
      "Amazon Elastic Container Service (Amazon ECS)",
      "Amazon GuardDuty",
      "AWS Shield",
      "AWS Auto Scaling"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Auto Scaling (y EC2 Auto Scaling) monitorea el estado de las instancias y reemplaza automáticamente cualquier instancia que falle las comprobaciones de estado."
  },
  {
    "id": 429,
    "question": "¿Qué servicio de AWS proporciona a las aplicaciones locales acceso de baja latencia a los datos almacenados en la nube de AWS?",
    "options": [
      "Amazon CloudFront",
      "AWS Storage Gateway",
      "AWS Backup",
      "AWS DataSync"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Storage Gateway conecta aplicaciones locales con el almacenamiento en la nube de AWS usando caché local para acceso de baja latencia."
  },
  {
    "id": 430,
    "question": "¿Qué proporciona Amazon CloudFront?",
    "options": [
      "Escalado automático para todos los recursos de una aplicación desde una interfaz unificada",
      "Entrega segura de datos, videos, aplicaciones y APIs a usuarios globalmente con baja latencia",
      "Capacidad de gestionar tráfico global mediante enrutamiento por latencia, geo DNS y ponderado",
      "Distribución automática de tráfico entrante entre instancias EC2, contenedores y Lambda"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon CloudFront es una red de entrega de contenido (CDN) que distribuye datos, videos, aplicaciones y APIs globalmente con baja latencia."
  },
  {
    "id": 431,
    "question": "¿Qué servicio de AWS respalda el despliegue y la gestión de aplicaciones en la nube de AWS?",
    "options": [
      "Amazon CodeGuru",
      "AWS Fargate",
      "AWS CodeCommit",
      "AWS Elastic Beanstalk"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Elastic Beanstalk es un servicio PaaS diseñado para simplificar el despliegue y la gestión de aplicaciones web en AWS."
  },
  {
    "id": 432,
    "question": "Una empresa desea integrar procesamiento de lenguaje natural (NLP) en paneles de inteligencia empresarial (BI) para hacer preguntas y recibir respuestas con visualizaciones relevantes. ¿Qué servicio o herramienta cumplirá estos requisitos?",
    "options": [
      "Amazon Macie",
      "Amazon Rekognition",
      "Amazon QuickSight Q",
      "Amazon Lex"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon QuickSight Q utiliza Machine Learning y NLP para responder preguntas empresariales en lenguaje natural con visualizaciones interactivas."
  },
  {
    "id": 433,
    "question": "¿Qué función o clase de almacenamiento de Amazon S3 utiliza la red troncal de AWS y las ubicaciones periféricas para reducir la latencia desde el usuario final hasta Amazon S3?",
    "options": [
      "S3 Cross-Region Replication",
      "S3 Transfer Acceleration",
      "S3 Event Notifications",
      "S3 Standard-Infrequent Access (S3 Standard-IA)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "S3 Transfer Acceleration enruta las transferencias hacia la ubicación periférica de CloudFront más cercana y luego por la red troncal de AWS hasta S3."
  },
  {
    "id": 434,
    "question": "¿Qué servicio de AWS proporciona la capacidad de alojar una base de datos NoSQL en la nube de AWS?",
    "options": [
      "Amazon Aurora",
      "Amazon DynamoDB",
      "Amazon RDS",
      "Amazon Redshift"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon DynamoDB es el servicio de base de datos NoSQL (clave-valor y documentos) completamente administrado de AWS."
  },
  {
    "id": 435,
    "question": "¿Qué servicio de AWS es una base de datos relacional compatible con MySQL y PostgreSQL?",
    "options": [
      "Amazon Redshift",
      "Amazon DynamoDB",
      "Amazon Aurora",
      "Amazon Neptune"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Aurora es un motor de base de datos relacional completamente administrado compatible con MySQL y PostgreSQL."
  },
  {
    "id": 436,
    "question": "¿Qué principio de diseño de arquitectura describe la necesidad de aislar fallos entre componentes dependientes en la nube de AWS?",
    "options": [
      "Usar un diseño monolítico.",
      "Diseñar para la automatización.",
      "Diseñar para puntos únicos de fallo.",
      "Acoplar débilmente los componentes (Loosely couple components)."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "El acoplamiento débil (loose coupling) minimiza las dependencias entre componentes para evitar que el fallo de uno afecte a todo el sistema."
  },
  {
    "id": 437,
    "question": "¿Qué beneficio de la computación en la nube le da a una empresa la capacidad de desplegar aplicaciones a usuarios de todo el mundo mediante una red de regiones, zonas de disponibilidad y ubicaciones periféricas de AWS?",
    "options": [
      "Economía de escala",
      "Alcance global (Global reach)",
      "Agilidad",
      "Alta disponibilidad"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "El alcance global (Global reach) permite llegar a usuarios en todo el mundo aprovechando la infraestructura distribuida de AWS."
  },
  {
    "id": 438,
    "question": "¿Qué servicio de AWS facilita el monitoreo y la solución de problemas de registros de aplicaciones y recursos en la nube?",
    "options": [
      "Amazon EC2",
      "AWS Identity and Access Management (IAM)",
      "Amazon CloudWatch",
      "AWS CloudTrail"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon CloudWatch recopila métricas, registros (logs) y eventos para monitorear el rendimiento y solucionar problemas en tiempo real."
  },
  {
    "id": 439,
    "question": "¿Qué servicio de AWS utiliza AWS Compute Optimizer para proporcionar recomendaciones de tamaño basadas en métricas de carga de trabajo?",
    "options": [
      "Amazon EC2",
      "Amazon RDS",
      "Amazon Lightsail",
      "AWS Step Functions"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Compute Optimizer analiza las métricas de utilización de instancias Amazon EC2 (entre otros recursos) para recomendar tamaños óptimos."
  },
  {
    "id": 440,
    "question": "¿Qué servicio de AWS ayudará a una empresa a planificar una migración a AWS recopilando datos de configuración, uso y comportamiento de centros de datos locales?",
    "options": [
      "AWS Resource Groups",
      "AWS Application Discovery Service",
      "AWS Service Catalog",
      "AWS Systems Manager"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Application Discovery Service recopila información de servidores locales, uso y dependencias para planificar migraciones a AWS."
  },
  {
    "id": 441,
    "question": "¿Qué servicio de AWS utiliza una combinación de publicadores y suscriptores (pub/sub)?",
    "options": [
      "AWS Lambda",
      "Amazon Simple Notification Service (Amazon SNS)",
      "Amazon CloudWatch",
      "AWS CloudFormation"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon SNS utiliza el modelo publicador-suscriptor (pub/sub) mediante temas (topics) para distribuir mensajes a múltiples suscriptores."
  },
  {
    "id": 442,
    "question": "Una empresa está en las primeras etapas de planificación de una migración a AWS y desea obtener el costo total mensual proyectado para futuras instancias de Amazon EC2 y su almacenamiento asociado. ¿Qué servicio o herramienta debe usar?",
    "options": [
      "AWS Pricing Calculator",
      "AWS Compute Optimizer",
      "AWS Trusted Advisor",
      "AWS Application Migration Service"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Pricing Calculator permite estimar los costos mensuales proyectados de instancias EC2 y almacenamiento antes de desplegarlos."
  },
  {
    "id": 443,
    "question": "¿Qué servicio o herramienta de AWS monitorea los recursos y aplicaciones de AWS en tiempo real?",
    "options": [
      "AWS Trusted Advisor",
      "Amazon CloudWatch",
      "AWS CloudTrail",
      "AWS Cost Explorer"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon CloudWatch proporciona monitoreo y observabilidad en tiempo real mediante métricas, registros, paneles y alarmas."
  },
  {
    "id": 444,
    "question": "¿Qué capacidad del AWS Cloud Adoption Framework (AWS CAF) pertenece a la perspectiva de Negocio (Business)?",
    "options": [
      "Gestión de programas y proyectos",
      "Ciencia de datos (Data science)",
      "Observabilidad",
      "Gestión de cambios y lanzamientos"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Ciencia de datos (Data science) pertenece a la perspectiva de Negocio del AWS CAF, ayudando a tomar decisiones basadas en datos."
  },
  {
    "id": 445,
    "question": "¿Qué recurso de AWS puede ayudar a una empresa a reducir sus costos a cambio de un compromiso de uso al utilizar instancias de Amazon EC2?",
    "options": [
      "Compute Savings Plans",
      "Grupo de Auto Scaling",
      "Instancia bajo demanda (On-Demand Instance)",
      "Almacén de instancias de EC2 (EC2 instance store)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Compute Savings Plans ofrece descuentos significativos en EC2, Lambda y Fargate a cambio de un compromiso de uso constante durante 1 o 3 años."
  },
  {
    "id": 446,
    "question": "¿Qué perspectiva del AWS Cloud Adoption Framework (AWS CAF) incluye una capacidad para una arquitectura de datos y análisis bien diseñada?",
    "options": [
      "Seguridad (Security)",
      "Gobernanza (Governance)",
      "Operaciones (Operations)",
      "Plataforma (Platform)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "La perspectiva de Plataforma (Platform) del AWS CAF abarca el diseño técnico de arquitecturas de datos, análisis e infraestructura."
  },
  {
    "id": 447,
    "question": "¿Qué opciones son capacidades de la perspectiva de Personas del Marco de Adopción de la Nube de AWS (AWS CAF)? (Seleccione dos).",
    "options": [
      "Alineación organizacional",
      "Gestión de portafolio",
      "Diseño organizacional",
      "Gestión de riesgos",
      "Desarrollo de aplicaciones modernas"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "La perspectiva de Personas de AWS CAF incluye capacidades como alineación organizacional y diseño organizacional para acelerar la adopción de la nube."
  },
  {
    "id": 448,
    "question": "Una empresa necesita un puente entre la tecnología y el negocio para evolucionar hacia una cultura de crecimiento y aprendizaje continuo. ¿Qué perspectiva de AWS CAF sirve como este puente?",
    "options": [
      "Personas",
      "Gobernanza",
      "Operaciones",
      "Seguridad"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "La perspectiva de Personas de AWS CAF actúa como puente entre la tecnología y el negocio, impulsando una cultura de aprendizaje continuo y transformación organizacional."
  },
  {
    "id": 449,
    "question": "¿Qué opción es responsabilidad de AWS según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Seguridad de los datos de la aplicación",
      "Gestión de parches para aplicaciones en instancias de Amazon EC2",
      "Gestión de parches de la infraestructura subyacente para servicios administrados",
      "Gestión de identidades y accesos (IAM) de la aplicación"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS es responsable de la seguridad 'de' la nube, lo que incluye la gestión de parches de la infraestructura subyacente en los servicios administrados."
  },
  {
    "id": 450,
    "question": "¿Qué servicio o recurso de AWS puede identificar y generar informes sobre recursos de IAM en una cuenta de AWS que se comparten con otra cuenta de AWS?",
    "options": [
      "Informe de credenciales de IAM",
      "AWS IAM Identity Center (AWS SSO)",
      "AWS IAM Access Analyzer",
      "Grupo de usuarios de Amazon Cognito"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS IAM Access Analyzer identifica recursos de tu organización y cuentas que se comparten con entidades externas y genera informes detallados."
  },
  {
    "id": 451,
    "question": "¿Qué pilar del AWS Well-Architected Framework se enfoca en la asignación estructurada y optimizada de los recursos informáticos?",
    "options": [
      "Fiabilidad",
      "Excelencia operativa",
      "Eficiencia del rendimiento",
      "Sostenibilidad"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El pilar de Eficiencia del rendimiento se centra en utilizar los recursos de cómputo de manera eficiente y estructurada para cumplir con los requisitos del sistema."
  },
  {
    "id": 452,
    "question": "¿Qué capacidades de AWS CAF pertenecen a la perspectiva de Gobernanza? (Seleccione dos).",
    "options": [
      "Gestión de programas y proyectos",
      "Gestión de productos",
      "Gestión de portafolio",
      "Gestión de riesgos",
      "Gestión de eventos"
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "La perspectiva de Gobernanza de AWS CAF incluye gestión de programas y proyectos, gestión de riesgos, gestión de beneficios y gestión financiera de la nube."
  },
  {
    "id": 453,
    "question": "Una empresa desea utilizar AWS Managed Services (AMS) para soporte operativo y quiere comprender el alcance de AMS. ¿Qué característica de AMS cumple con estos requisitos?",
    "options": [
      "Gestión de landing zone y redes",
      "Desarrollo de aplicaciones del cliente",
      "Configuración de pipelines DevSecOps",
      "Monitoreo de registros de aplicaciones"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Managed Services (AMS) proporciona operaciones continuas de infraestructura de AWS, incluida la gestión de landing zones y redes."
  },
  {
    "id": 454,
    "question": "Una empresa desea migrar su carga de trabajo NoSQL local a Amazon DynamoDB. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Migration Hub",
      "AWS Database Migration Service (AWS DMS)",
      "Migration Evaluator",
      "AWS Application Migration Service"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS DMS permite migrar bases de datos relacionales, almacenes de datos y bases de datos NoSQL a AWS (como Amazon DynamoDB) de forma rápida y segura."
  },
  {
    "id": 455,
    "question": "Una empresa está buscando los tipos y tamaños correctos de instancias de Amazon EC2 para cumplir con sus requisitos de rendimiento y capacidad al menor costo posible. ¿Qué opción describe con precisión las acciones de la empresa?",
    "options": [
      "Auto Scaling",
      "Niveles de almacenamiento (Storage tiering)",
      "Ajuste de tamaño (Rightsizing)",
      "Programación de instancias"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El ajuste de tamaño (rightsizing) consiste en adaptar los tipos y tamaños de instancias a las necesidades reales de la carga de trabajo al menor costo posible."
  },
  {
    "id": 456,
    "question": "Una empresa desea administrar la seguridad de inicio de sesión de los usuarios de su fuerza laboral y gestionar de forma centralizada su acceso a todas las cuentas y aplicaciones de AWS. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Audit Manager",
      "Amazon Cognito",
      "AWS Security Hub",
      "AWS IAM Identity Center (AWS Single Sign-On)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS IAM Identity Center (anteriormente AWS SSO) permite administrar de forma centralizada el acceso de los usuarios de la fuerza laboral a múltiples cuentas de AWS y aplicaciones empresariales."
  },
  {
    "id": 457,
    "question": "Una empresa desea un informe que muestre el estado de los dispositivos MFA que utilizan todos los usuarios en su cuenta de AWS. ¿Qué característica o servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Cost and Usage Reports",
      "Informes de credenciales de IAM",
      "Detailed Billing Reports",
      "Informes de AWS Cost Explorer"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "El informe de credenciales de IAM enumera todos los usuarios de la cuenta y el estado de sus credenciales, incluidos contraseñas, claves de acceso y dispositivos MFA."
  },
  {
    "id": 458,
    "question": "Una empresa desea utilizar capacidades de machine learning para analizar datos de registros de sus instancias de Amazon EC2 y realizar investigaciones de seguridad de manera eficiente. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon Inspector",
      "Amazon QuickSight",
      "Amazon Detective",
      "Amazon GuardDuty"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Detective utiliza machine learning y análisis de grafos para ayudar a investigar y determinar la causa raíz de posibles incidentes de seguridad."
  },
  {
    "id": 459,
    "question": "Una empresa está lanzando una aplicación móvil en AWS y desea que los usuarios inicien sesión a través de proveedores de identidad (IdP) de redes sociales. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Lambda",
      "Amazon Cognito",
      "AWS Secrets Manager",
      "Amazon CloudFront"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Cognito proporciona autenticación, autorización y gestión de usuarios para aplicaciones web y móviles, admitiendo inicio de sesión con proveedores sociales como Google, Facebook y Apple."
  },
  {
    "id": 460,
    "question": "¿Qué servicio o herramienta gratuita de AWS crea casos de negocio basados en datos para la planificación en la nube?",
    "options": [
      "Migration Evaluator",
      "AWS Billing Conductor",
      "AWS Billing Console",
      "Amazon Forecast"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Migration Evaluator es un servicio gratuito de AWS que ayuda a crear casos de negocio proyectados y basados en datos para planificar migraciones a la nube."
  },
  {
    "id": 461,
    "question": "¿Qué concepto de la nube se demuestra al utilizar AWS Cost Explorer?",
    "options": [
      "Ajuste de tamaño (Rightsizing)",
      "Fiabilidad",
      "Resiliencia",
      "Modernización"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Cost Explorer proporciona recomendaciones de rightsizing para identificar instancias infrautilizadas o inactivas y reducir costos."
  },
  {
    "id": 462,
    "question": "Una empresa desea implementar una aplicación web basada en Java no contenerizada en AWS utilizando un servicio administrado para aprovisionar capacidad automáticamente, equilibrar la carga, escalar y monitorear el estado. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon ECS",
      "AWS Lambda",
      "Amazon EKS",
      "AWS Elastic Beanstalk"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Elastic Beanstalk es un servicio administrado que gestiona automáticamente el aprovisionamiento, balanceo de carga, escalado y monitoreo de aplicaciones web como Java."
  },
  {
    "id": 463,
    "question": "¿Qué servicio o herramienta de AWS brinda a los usuarios la capacidad de conectarse con AWS e implementar recursos mediante programación?",
    "options": [
      "Amazon QuickSight",
      "AWS PrivateLink",
      "AWS Direct Connect",
      "AWS SDKs"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Los SDK de AWS permiten a los desarrolladores interactuar con los servicios de AWS e implementar recursos de forma programática usando distintos lenguajes de programación."
  },
  {
    "id": 464,
    "question": "Una empresa ha implementado una aplicación web en instancias de Amazon EC2 que tienen un uso bajo. ¿Qué servicio o característica de AWS debe usar la empresa para ajustar el tamaño (rightsize) de las instancias EC2?",
    "options": [
      "AWS Config",
      "AWS Cost Anomaly Detection",
      "AWS Budgets",
      "AWS Compute Optimizer"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Compute Optimizer analiza los patrones de uso históricos mediante machine learning para recomendar configuraciones óptimas de instancias EC2 y reducir costos."
  },
  {
    "id": 465,
    "question": "Una empresa desea definir una política central de protección de datos que funcione en todos los servicios de AWS para recursos de cómputo, almacenamiento y bases de datos. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Batch",
      "AWS Elastic Disaster Recovery",
      "AWS Backup",
      "Amazon FSx"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Backup es un servicio totalmente administrado que centraliza y automatiza las copias de seguridad y políticas de protección de datos en múltiples servicios de AWS."
  },
  {
    "id": 466,
    "question": "Una empresa necesita categorizar y rastrear el costo de uso de AWS según categorías comerciales. ¿Qué servicio o característica de AWS debe utilizar la empresa?",
    "options": [
      "Etiquetas de asignación de costos (Cost allocation tags)",
      "AWS Organizations",
      "AWS Security Hub",
      "AWS Cost and Usage Report"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las etiquetas de asignación de costos permiten organizar los recursos de AWS y desglosar los costos por categorías de negocio, departamentos o proyectos."
  },
  {
    "id": 467,
    "question": "¿Qué servicio de AWS puede migrar datos entre servicios de almacenamiento de AWS?",
    "options": [
      "AWS DataSync",
      "AWS Direct Connect",
      "AWS Lake Formation",
      "Amazon S3"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS DataSync automatiza y acelera la transferencia de datos entre el almacenamiento local y AWS, así como entre distintos servicios de almacenamiento de AWS."
  },
  {
    "id": 468,
    "question": "¿Qué afirmaciones representan la rentabilidad de la nube de AWS? (Seleccione dos).",
    "options": [
      "Los usuarios pueden cambiar gastos fijos por gastos variables.",
      "Los usuarios pueden implementar en todo el mundo en minutos.",
      "AWS ofrece mayor velocidad y agilidad.",
      "AWS es responsable de aplicar parches a la infraestructura.",
      "Los usuarios se benefician de las economías de escala."
    ],
    "correct": [
      0,
      4
    ],
    "multiple": true,
    "explanation": "Cambiar gastos fijos de capital por gastos variables y beneficiarse de las economías de escala masivas de AWS son dos ventajas económicas clave de la nube."
  },
  {
    "id": 469,
    "question": "Una empresa desea diseñar su arquitectura en la nube para que pueda admitir innovaciones de desarrollo y mejorar continuamente los procesos y procedimientos. ¿Qué pilar del AWS Well-Architected Framework aborda esto?",
    "options": [
      "Seguridad",
      "Eficiencia del rendimiento",
      "Excelencia operativa",
      "Fiabilidad"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El pilar de Excelencia operativa se enfoca en ejecutar y monitorear sistemas para aportar valor al negocio y mejorar continuamente los procesos y procedimientos."
  },
  {
    "id": 470,
    "question": "Una empresa necesita consolidar la facturación de varias cuentas de AWS utilizando una sola cuenta para pagar en nombre de todas las demás cuentas. ¿Qué servicio o herramienta de AWS cumple con este requisito?",
    "options": [
      "AWS Trusted Advisor",
      "AWS Organizations",
      "AWS Budgets",
      "AWS Service Catalog"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Organizations ofrece facturación consolidada, permitiendo pagar por todas las cuentas miembro desde una única cuenta de administración."
  },
  {
    "id": 471,
    "question": "Una empresa está trasladando servicios de TI locales a AWS y el equipo de finanzas desea establecer límites de gasto y recibir notificaciones si se exceden. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Cost and Usage Reports",
      "AWS Budgets",
      "Facturación consolidada de AWS Organizations",
      "Cost Explorer"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Budgets permite establecer presupuestos personalizados de costos y uso, y enviar alertas cuando el gasto real o previsto supera los umbrales definidos."
  },
  {
    "id": 472,
    "question": "¿Qué planes de AWS Support brindan acceso a un Administrador Técnico de Cuentas (TAM) de AWS? (Seleccione dos).",
    "options": [
      "AWS Basic Support",
      "AWS Developer Support",
      "AWS Business Support",
      "AWS Enterprise On-Ramp Support",
      "AWS Enterprise Support"
    ],
    "correct": [
      3,
      4
    ],
    "multiple": true,
    "explanation": "Tanto AWS Enterprise On-Ramp Support (con un grupo de TAMs) como AWS Enterprise Support (con un TAM designado) brindan acceso a un Technical Account Manager."
  },
  {
    "id": 473,
    "question": "¿Dónde pueden los usuarios encontrar ejemplos de diseños de soluciones en la nube de AWS?",
    "options": [
      "AWS Marketplace",
      "AWS Service Catalog",
      "AWS Architecture Center",
      "AWS Trusted Advisor"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Architecture Center ofrece arquitecturas de referencia, diagramas, documentos técnicos y ejemplos de diseños de soluciones en AWS."
  },
  {
    "id": 474,
    "question": "¿Qué tarea es responsabilidad de una empresa que utiliza Amazon RDS?",
    "options": [
      "Aprovisionar la infraestructura subyacente.",
      "Crear políticas de IAM para controlar el acceso administrativo al servicio.",
      "Instalar cables para cómputo y almacenamiento.",
      "Instalar y aplicar parches al sistema operativo de RDS."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "En Amazon RDS, AWS gestiona la infraestructura y el sistema operativo subyacente, mientras que el cliente es responsable de las políticas de IAM, el acceso y los datos."
  },
  {
    "id": 475,
    "question": "¿Cuál de las siguientes es una ventaja que la nube de AWS ofrece a los usuarios?",
    "options": [
      "Los usuarios eliminan la necesidad de adivinar los requisitos de capacidad de infraestructura.",
      "Los usuarios reducen los costos variables manteniendo la propiedad exclusiva del hardware de TI.",
      "Los usuarios mantienen el control del hardware de infraestructura de TI subyacente.",
      "Los usuarios mantienen el control del sistema operativo para servicios administrados."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Una de las seis ventajas principales de la nube de AWS es dejar de adivinar la capacidad, pudiendo escalar recursos hacia arriba o hacia abajo según la demanda real."
  },
  {
    "id": 476,
    "question": "¿Qué característica de Amazon RDS crea automáticamente una instancia de base de datos principal y replica los datos de forma síncrona en una instancia en otra Zona de Disponibilidad?",
    "options": [
      "Réplicas de lectura (Read replicas)",
      "Implementación azul/verde (Blue/green deployment)",
      "Implementación Multi-AZ",
      "Instancias Reservadas"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las implementaciones Multi-AZ de Amazon RDS proporcionan alta disponibilidad y conmutación por error automática mediante replicación síncrona en otra Zona de Disponibilidad."
  },
  {
    "id": 477,
    "question": "Una empresa necesita verificar si existen claves de acceso de IAM que no se han rotado recientemente. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS WAF",
      "AWS Shield",
      "Amazon Cognito",
      "AWS Trusted Advisor"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Trusted Advisor incluye comprobaciones de seguridad que detectan claves de acceso de IAM que no han sido rotadas en los últimos 90 días."
  },
  {
    "id": 478,
    "question": "Una empresa ejecuta muchas instancias de Amazon EC2 en su VPC y desea un recurso de seguridad nativo de AWS para controlar el tráfico de red entre ciertas instancias EC2. ¿Qué servicio o característica de AWS cumple con este requisito?",
    "options": [
      "ACL de red (Network ACLs)",
      "AWS WAF",
      "Amazon GuardDuty",
      "Grupos de seguridad (Security groups)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Los grupos de seguridad actúan como firewalls virtuales a nivel de instancia para controlar el tráfico entrante y saliente entre instancias de Amazon EC2."
  },
  {
    "id": 479,
    "question": "¿Cuáles de los siguientes pueden ser componentes de una VPC en la nube de AWS? (Seleccione dos).",
    "options": [
      "Amazon API Gateway",
      "Buckets y objetos de Amazon S3",
      "AWS Storage Gateway",
      "Internet gateway",
      "Subred (Subnet)"
    ],
    "correct": [
      3,
      4
    ],
    "multiple": true,
    "explanation": "Las subredes y los Internet gateways son componentes fundamentales de una Amazon VPC para organizar el espacio de direcciones IP y permitir la conectividad a Internet."
  },
  {
    "id": 480,
    "question": "Una empresa está construyendo una nueva aplicación en AWS y necesita que permanezca disponible si falla un componente individual de la aplicación. ¿Qué principio de diseño aplica?",
    "options": [
      "Recursos desechables",
      "Automatización",
      "Ajuste de tamaño (Rightsizing)",
      "Acoplamiento flexible (Loose coupling)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "El acoplamiento flexible (loose coupling) reduce las dependencias entre componentes para que el fallo de uno no provoque la caída de toda la aplicación."
  },
  {
    "id": 481,
    "question": "Una empresa desea utilizar un servicio administrado para identificar y proteger datos confidenciales almacenados en Amazon S3. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS IAM Access Analyzer",
      "Amazon GuardDuty",
      "Amazon Inspector",
      "Amazon Macie"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon Macie utiliza machine learning y coincidencia de patrones para descubrir y proteger datos confidenciales (como PII) almacenados en Amazon S3."
  },
  {
    "id": 482,
    "question": "¿Qué servicio o característica de AWS puede configurar un usuario para limitar el acceso a la red a nivel de subred?",
    "options": [
      "AWS Shield",
      "AWS WAF",
      "ACL de red (Network ACL)",
      "Grupo de seguridad (Security group)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Una ACL de red (NACL) es una capa opcional de seguridad para la VPC que actúa como firewall sin estado para controlar el tráfico a nivel de subred."
  },
  {
    "id": 483,
    "question": "¿Qué servicio de AWS puede utilizar una empresa para administrar claves de cifrado en la nube?",
    "options": [
      "AWS License Manager",
      "AWS Certificate Manager (ACM)",
      "AWS CloudHSM",
      "AWS Directory Service"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS CloudHSM proporciona módulos de seguridad de hardware (HSM) dedicados en la nube para generar y administrar tus propias claves de cifrado."
  },
  {
    "id": 484,
    "question": "Una empresa desea mejorar la seguridad lanzando un sistema de detección de intrusiones (IDS) de terceros desde su cuenta de AWS. ¿Qué servicio o recurso de AWS debe utilizar?",
    "options": [
      "AWS Security Hub",
      "AWS Marketplace",
      "AWS Quick Starts",
      "AWS Security Center"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Marketplace es un catálogo digital que facilita la búsqueda, compra e implementación de software de terceros, incluidos sistemas IDS y soluciones de seguridad."
  },
  {
    "id": 485,
    "question": "¿Cómo ayuda la nube de AWS a las empresas a incorporar agilidad en sus procesos e infraestructura en la nube?",
    "options": [
      "Las empresas pueden evitar aprovisionar demasiada capacidad.",
      "Las empresas pueden expandirse a nuevas regiones geográficas.",
      "Las empresas pueden acceder a una gama de tecnologías para experimentar e innovar rápidamente.",
      "Las empresas pueden pagar por los recursos de TI solo cuando los utilizan."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "La agilidad en la nube permite acceder rápidamente a una amplia variedad de servicios y tecnologías para experimentar, iterar e innovar con menor costo y tiempo."
  },
  {
    "id": 486,
    "question": "¿Qué servicio o herramienta de AWS brinda a una empresa la capacidad de lanzar cambios de aplicaciones de forma automatizada?",
    "options": [
      "Amazon AppFlow",
      "AWS CodeDeploy",
      "AWS PrivateLink",
      "Amazon EKS Distro"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS CodeDeploy es un servicio totalmente administrado que automatiza la implementación de código en instancias EC2, servidores locales, AWS Lambda y Amazon ECS."
  },
  {
    "id": 487,
    "question": "¿Qué perspectiva de AWS CAF se enfoca en administrar identidades y permisos a escala?",
    "options": [
      "Operaciones",
      "Plataforma",
      "Gobernanza",
      "Seguridad"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "La perspectiva de Seguridad de AWS CAF incluye la gestión de identidades y accesos (IAM) para administrar identidades y permisos a escala."
  },
  {
    "id": 488,
    "question": "¿Qué servicio o característica de AWS permite a los usuarios almacenar de forma segura credenciales cifradas y recuperarlas cuando sea necesario?",
    "options": [
      "AWS Encryption SDK",
      "AWS Security Hub",
      "AWS Secrets Manager",
      "AWS Artifact"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Secrets Manager permite almacenar, rotar, administrar y recuperar de forma segura credenciales de bases de datos, claves de API y otros secretos."
  },
  {
    "id": 489,
    "question": "¿Qué pilar del AWS Well-Architected Framework se alinea con la capacidad de realizar cambios frecuentes, pequeños y reversibles en la arquitectura de la nube de AWS?",
    "options": [
      "Seguridad",
      "Optimización de costos",
      "Excelencia operativa",
      "Eficiencia del rendimiento"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Realizar cambios frecuentes, pequeños y reversibles es un principio de diseño clave del pilar de Excelencia operativa."
  },
  {
    "id": 490,
    "question": "¿Con qué servicio o recurso de AWS puede una empresa implementar reglas de AWS WAF?",
    "options": [
      "Amazon EC2",
      "Application Load Balancer",
      "AWS Trusted Advisor",
      "Network Load Balancer"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS WAF se puede asociar con Application Load Balancer (ALB), Amazon CloudFront, Amazon API Gateway y AWS AppSync."
  },
  {
    "id": 491,
    "question": "Una empresa aloja su sitio web en instancias de Amazon EC2 y necesita llegar a una audiencia global con la mínima latencia. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon Route 53",
      "Amazon CloudFront",
      "Elastic Load Balancing",
      "AWS Lambda"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon CloudFront es una red de entrega de contenido (CDN) que almacena contenido en caché en ubicaciones de borde globales para reducir la latencia."
  },
  {
    "id": 492,
    "question": "¿Qué principio de diseño de AWS enfatiza la reducción de las interdependencias entre los componentes de una aplicación?",
    "options": [
      "Escalabilidad",
      "Acoplamiento flexible (Loose coupling)",
      "Automatización",
      "Almacenamiento en caché"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "El acoplamiento flexible (loose coupling) minimiza las dependencias directas entre componentes para mejorar la resiliencia y facilitar el escalado independiente."
  },
  {
    "id": 493,
    "question": "Una empresa desea proporcionar a un empleado acceso a Amazon RDS, limitado únicamente a AWS CLI y SDKs, siguiendo el principio de privilegio mínimo. ¿Qué acciones debe tomar? (Seleccione dos).",
    "options": [
      "Crear un usuario de IAM solo con acceso a la Consola.",
      "Crear un usuario de IAM solo con acceso programático.",
      "Crear un rol de IAM solo con acceso a la Consola.",
      "Crear una política de IAM con acceso de administrador y adjuntarla al usuario.",
      "Crear una política de IAM con acceso a Amazon RDS y adjuntarla al usuario."
    ],
    "correct": [
      1,
      4
    ],
    "multiple": true,
    "explanation": "Para cumplir con el privilegio mínimo y limitar el acceso a CLI/SDKs, se debe crear un usuario de IAM solo con acceso programático y adjuntarle una política específica para Amazon RDS."
  },
  {
    "id": 494,
    "question": "Una empresa ejecuta un servidor web de informes en Amazon EC2 una vez por semana y una vez a fin de mes; las instancias se pueden apagar cuando no están en uso. ¿Cuál es el modelo de facturación más rentable?",
    "options": [
      "Instancias Reservadas Estándar",
      "Instancias Reservadas Convertibles",
      "Reservas de Capacidad Bajo Demanda",
      "Instancias Bajo Demanda (On-Demand)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Las instancias On-Demand permiten pagar solo por el tiempo de cómputo utilizado sin compromisos a largo plazo, ideal para cargas esporádicas y cortas."
  },
  {
    "id": 495,
    "question": "Una empresa desea descubrir, preparar, mover e integrar datos de múltiples fuentes para análisis de datos y machine learning. ¿Qué servicio de integración de datos sin servidor de AWS cumple con este requisito?",
    "options": [
      "AWS Glue",
      "AWS Data Exchange",
      "Amazon Athena",
      "Amazon EMR"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Glue es un servicio de integración de datos (ETL) sin servidor que facilita descubrir, preparar y combinar datos para análisis y machine learning."
  },
  {
    "id": 496,
    "question": "Una empresa está trasladando entornos de desarrollo y pruebas a AWS; la falta de disponibilidad ocasional es aceptable. ¿Cuál es el modelo de precios de EC2 más rentable?",
    "options": [
      "Instancias Reservadas",
      "Instancias Bajo Demanda (On-Demand)",
      "Instancias Spot",
      "Hosts Dedicados"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las instancias Spot ofrecen descuentos de hasta el 90% respecto a On-Demand y son ideales para cargas de trabajo flexibles o tolerantes a interrupciones como desarrollo y pruebas."
  },
  {
    "id": 497,
    "question": "Una empresa implementa su aplicación en Amazon EC2 y ocasionalmente experimenta aumentos repentinos en la demanda. ¿Qué servicio o concepto de AWS responde a los cambios en la demanda al menor costo?",
    "options": [
      "AWS Auto Scaling",
      "AWS Compute Optimizer",
      "AWS Cost Explorer",
      "AWS Well-Architected Framework"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Auto Scaling ajusta automáticamente la capacidad para mantener un rendimiento constante al menor costo posible cuando la demanda sube o baja."
  },
  {
    "id": 498,
    "question": "Una empresa desea organizar a sus usuarios para poder otorgar permisos a los usuarios como un grupo. ¿Qué servicio o herramienta de AWS cumple con este requisito?",
    "options": [
      "Grupos de seguridad (Security groups)",
      "AWS Identity and Access Management (IAM)",
      "Grupos de recursos (Resource groups)",
      "AWS Security Hub"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS IAM permite crear grupos de usuarios de IAM y asignar políticas de permisos a todo el grupo de forma centralizada."
  },
  {
    "id": 499,
    "question": "Una empresa crea una aplicación utilizando AWS Lambda para ejecutar código Python. Según el modelo de responsabilidad compartida de AWS, ¿qué tareas son responsabilidad de la empresa? (Seleccione dos).",
    "options": [
      "Gestión de la infraestructura subyacente.",
      "Gestión del sistema operativo.",
      "Escribir el código de la lógica de negocio.",
      "Instalación del entorno de ejecución del lenguaje.",
      "Proporcionar acceso de IAM al servicio Lambda."
    ],
    "correct": [
      2,
      4
    ],
    "multiple": true,
    "explanation": "En AWS Lambda, AWS gestiona la infraestructura, el sistema operativo y el runtime, mientras que el cliente es responsable de su código y de los permisos de IAM."
  },
  {
    "id": 500,
    "question": "Una empresa necesita identificar quién accedió a un servicio de AWS y qué acción se realizó durante un período de tiempo determinado. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon CloudWatch",
      "AWS CloudTrail",
      "AWS Security Hub",
      "Amazon Inspector"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra la actividad de las llamadas a la API y los eventos de la cuenta de AWS, permitiendo auditar quién realizó qué acción y cuándo."
  },
  {
    "id": 501,
    "question": "Una empresa desea un servicio centralizado de AWS para hacer cumplir el cumplimiento normativo y gobernar/controlar quién puede implementar, administrar y retirar recursos de AWS. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon CloudWatch",
      "AWS Service Catalog",
      "Amazon GuardDuty",
      "AWS Security Hub"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Service Catalog permite crear y administrar catálogos de servicios de TI aprobados para uso en AWS, garantizando gobernanza y cumplimiento."
  },
  {
    "id": 502,
    "question": "¿A qué se refiere 'la seguridad de la nube' (security of the cloud) en el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Disponibilidad de servicios de AWS como Amazon EC2",
      "Seguridad de la infraestructura en la nube que ejecuta todos los servicios de AWS",
      "Implementación de políticas de contraseñas para usuarios de IAM",
      "Seguridad de los entornos de los clientes mediante socios de AWS Network Firewall"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "'Seguridad de la nube' se refiere a la responsabilidad de AWS de proteger el hardware, el software, las redes y las instalaciones físicas que ejecutan los servicios de AWS."
  },
  {
    "id": 503,
    "question": "Una empresa tiene una aplicación que produce datos no estructurados continuamente y necesita un almacenamiento duradero y fácil de consultar. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon RDS",
      "Amazon Aurora",
      "Amazon QuickSight",
      "Amazon DynamoDB"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon DynamoDB es una base de datos NoSQL totalmente administrada, duradera y de alto rendimiento, adecuada para datos semiestructurados y no estructurados."
  },
  {
    "id": 504,
    "question": "¿Qué opciones son perspectivas de AWS CAF? (Seleccione dos).",
    "options": [
      "Fluidez en la nube (Cloud fluency)",
      "Seguridad",
      "Aceleración del cambio",
      "Arquitectura",
      "Negocio"
    ],
    "correct": [
      1,
      4
    ],
    "multiple": true,
    "explanation": "Las seis perspectivas de AWS CAF son: Negocio, Personas, Gobernanza, Plataforma, Seguridad y Operaciones."
  },
  {
    "id": 505,
    "question": "Una empresa desea migrar su infraestructura local de contenedores a AWS, evitando costos administrativos y operativos no planificados y adaptándose a un enfoque sin servidor. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon Connect",
      "AWS Fargate",
      "Amazon Lightsail",
      "Amazon EC2"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Fargate es un motor de cómputo sin servidor para contenedores que elimina la necesidad de aprovisionar y administrar servidores subyacentes."
  },
  {
    "id": 506,
    "question": "Una empresa desea ejecutar instancias de Amazon EC2 en diferentes ubicaciones dentro de la misma área geográfica utilizando múltiples redes eléctricas y conectividad de red independiente. ¿Qué solución cumple con este requisito?",
    "options": [
      "Múltiples ubicaciones de borde en la misma Región",
      "Múltiples Zonas de Disponibilidad en la misma Región de AWS",
      "Múltiples ubicaciones de Amazon Connect en la misma Región",
      "Múltiples ubicaciones de AWS Artifact en la misma Región"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Zonas de Disponibilidad dentro de una misma Región de AWS están físicamente separadas con energía, refrigeración y redes independientes para ofrecer alta disponibilidad."
  },
  {
    "id": 507,
    "question": "Una empresa de comercio electrónico implementó una aplicación web en Amazon EC2 y desea distribuir el tráfico HTTP entrante de manera uniforme entre todas las instancias en ejecución. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon EC2 Auto Scaling",
      "Application Load Balancer",
      "Gateway Load Balancer",
      "Network Load Balancer"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Application Load Balancer (ALB) opera en la capa de aplicación (capa 7) y está diseñado específicamente para distribuir tráfico HTTP y HTTPS."
  },
  {
    "id": 508,
    "question": "¿Qué servicio o característica de AWS brinda a los usuarios la capacidad de conectar VPCs y redes locales a un concentrador central (central hub)?",
    "options": [
      "Virtual private gateway",
      "AWS Transit Gateway",
      "Internet gateway",
      "Customer gateway"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Transit Gateway actúa como un concentrador de red central (enrutador en la nube) que conecta múltiples VPCs y redes locales de forma simplificada."
  },
  {
    "id": 509,
    "question": "Una empresa desea ejecutar una carga de trabajo intensiva en CPU en múltiples instancias de Amazon EC2. ¿Qué tipo de instancia de EC2 debe elegir?",
    "options": [
      "Instancias de propósito general (General purpose)",
      "Instancias optimizadas para cómputo (Compute optimized)",
      "Instancias optimizadas para memoria (Memory optimized)",
      "Instancias optimizadas para almacenamiento (Storage optimized)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las instancias optimizadas para cómputo (familia C) están diseñadas para cargas de trabajo con uso intensivo de CPU que requieren procesadores de alto rendimiento."
  },
  {
    "id": 510,
    "question": "Una empresa está conectando múltiples VPCs y redes locales y necesita un servicio de AWS que actúe como un enrutador en la nube para simplificar el emparejamiento (peering). ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Direct Connect",
      "AWS Transit Gateway",
      "Amazon Connect",
      "Amazon Route 53"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Transit Gateway actúa como un enrutador en la nube central que simplifica la interconexión entre múltiples VPCs y redes locales."
  },
  {
    "id": 511,
    "question": "Una empresa almacena una gran cantidad de datos a los que los auditores acceden solo dos veces al año. ¿Qué clase de almacenamiento de Amazon S3 ofrece el MENOR costo para este caso?",
    "options": [
      "Amazon S3 Outposts",
      "Amazon S3 Glacier Instant Retrieval",
      "Amazon S3 Standard",
      "Amazon S3 Intelligent-Tiering"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon S3 Intelligent-Tiering optimiza automáticamente los costos moviendo los datos entre niveles de acceso según los patrones de uso sin cargos por recuperación."
  },
  {
    "id": 512,
    "question": "¿Qué acción debe tomar una empresa para mejorar la seguridad en su cuenta de AWS?",
    "options": [
      "Requerir MFA para los usuarios con privilegios.",
      "Eliminar la cuenta de usuario raíz (root).",
      "Crear una clave de acceso para el usuario raíz.",
      "Crear una clave de acceso para cada usuario con privilegios."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Habilitar la autenticación multifactor (MFA) para el usuario raíz y los usuarios con privilegios es una práctica recomendada fundamental de seguridad en AWS."
  },
  {
    "id": 513,
    "question": "¿Cuáles de las siguientes son formas de mejorar la seguridad en AWS? (Seleccione dos).",
    "options": [
      "Usar AWS Artifact",
      "Otorgar los permisos más amplios a todos los roles de IAM",
      "Ejecutar código de aplicación con AWS Cloud",
      "Habilitar MFA con Amazon Cognito",
      "Usar las comprobaciones de seguridad de AWS Trusted Advisor"
    ],
    "correct": [
      3,
      4
    ],
    "multiple": true,
    "explanation": "Habilitar MFA con Amazon Cognito y utilizar las comprobaciones de seguridad de AWS Trusted Advisor ayudan a fortalecer activamente la postura de seguridad."
  },
  {
    "id": 514,
    "question": "¿Qué servicio de AWS puede utilizar una empresa para administrar claves de cifrado en la nube?",
    "options": [
      "AWS License Manager",
      "AWS Certificate Manager (ACM)",
      "AWS CloudHSM",
      "AWS Directory Service"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS CloudHSM ofrece módulos de seguridad de hardware (HSM) dedicados en AWS para generar y administrar claves de cifrado."
  },
  {
    "id": 515,
    "question": "Una empresa desea almacenar sus archivos en AWS para que los usuarios puedan descargarlos directamente mediante una URL pública. ¿Qué servicio o característica de AWS cumple con este requisito?",
    "options": [
      "Amazon Redshift",
      "Amazon EBS",
      "Amazon EFS",
      "Amazon S3"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon S3 es un servicio de almacenamiento de objetos que permite alojar archivos y ofrecer descargas directas a través de URLs públicas cuando se configura el acceso adecuado."
  },
  {
    "id": 516,
    "question": "Los desarrolladores desean implementar aplicaciones en AWS sin tener que aprovisionar la infraestructura ellos mismos. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS CloudFormation",
      "AWS CodeBuild",
      "AWS Elastic Beanstalk",
      "AWS CodeDeploy"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Elastic Beanstalk permite subir el código de la aplicación y se encarga automáticamente del aprovisionamiento, balanceo de carga y escalado de la infraestructura."
  },
  {
    "id": 517,
    "question": "Una empresa desea obtener información de sus datos y crear paneles interactivos de visualización de datos. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon SageMaker",
      "Amazon Rekognition",
      "Amazon QuickSight",
      "Amazon Kinesis"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon QuickSight es un servicio de inteligencia empresarial (BI) en la nube para crear y compartir paneles interactivos de visualización de datos."
  },
  {
    "id": 518,
    "question": "Un ingeniero de la nube desea almacenar datos en Amazon S3; a algunos datos se accede anualmente y a otros diariamente. ¿Cuál es la clase de almacenamiento de S3 más rentable?",
    "options": [
      "S3 Standard",
      "S3 Glacier Deep Archive",
      "S3 One Zone-IA",
      "S3 Intelligent-Tiering"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon S3 Intelligent-Tiering mueve automáticamente los objetos al nivel de almacenamiento más rentable cuando cambian los patrones de acceso."
  },
  {
    "id": 519,
    "question": "¿Cuáles de los siguientes son beneficios económicos de usar la nube de AWS? (Seleccione dos).",
    "options": [
      "Precios basados en el consumo",
      "Licencias perpetuas",
      "Economías de escala",
      "AWS Enterprise Support sin costo adicional",
      "Modelo de traer tu propio hardware (BYOH)"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "Los precios basados en el consumo (pago por uso) y las economías de escala masivas son beneficios económicos clave de la nube de AWS."
  },
  {
    "id": 520,
    "question": "Un usuario está moviendo una carga de trabajo desde un centro de datos local a una arquitectura distribuida entre el centro de datos local y la nube de AWS. ¿Qué tipo de migración es esta?",
    "options": [
      "De local a nativo de la nube (On-premises to cloud native)",
      "De híbrido a nativo de la nube (Hybrid to cloud native)",
      "De local a híbrido (On-premises to hybrid)",
      "De nativo de la nube a híbrido (Cloud native to hybrid)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Mover una carga de trabajo local a un entorno que combina infraestructura local y recursos de AWS corresponde a una migración de local a híbrido."
  },
  {
    "id": 521,
    "question": "Una empresa necesita almacenar datos de uso poco frecuente para archivos de datos y copias de seguridad a largo plazo de la manera más rentable. ¿Qué servicio o clase de almacenamiento de AWS cumple con este requisito?",
    "options": [
      "Amazon FSx for Lustre",
      "Amazon EBS",
      "Amazon EFS",
      "Amazon S3 Glacier Flexible Retrieval"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon S3 Glacier Flexible Retrieval ofrece almacenamiento de bajo costo diseñado específicamente para archivado y copias de seguridad a largo plazo."
  },
  {
    "id": 522,
    "question": "¿Qué servicio de AWS proporciona a los usuarios informes emitidos por AWS, certificaciones, acreditaciones y atestaciones de terceros?",
    "options": [
      "AWS Artifact",
      "AWS Trusted Advisor",
      "AWS Health Dashboard",
      "AWS Config"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Artifact es el portal de autoservicio bajo demanda para acceder a informes de cumplimiento, certificaciones y acuerdos de AWS."
  },
  {
    "id": 523,
    "question": "Una empresa necesita crear y publicar paneles interactivos de inteligencia empresarial (BI) con información impulsada por machine learning. ¿Qué servicio o herramienta de AWS cumple con este requisito?",
    "options": [
      "AWS Glue Studio",
      "Amazon QuickSight",
      "Amazon Redshift",
      "Amazon Athena"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon QuickSight permite crear paneles de BI interactivos con capacidades integradas de ML Insights como detección de anomalías y pronósticos."
  },
  {
    "id": 524,
    "question": "Una empresa tiene requisitos estrictos sobre el acceso de baja latencia a sistemas locales y la residencia de datos. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Wavelength",
      "AWS Transit Gateway",
      "AWS Ground Station",
      "AWS Outposts"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Outposts lleva infraestructura y servicios nativos de AWS directamente a tus instalaciones locales para casos que exigen baja latencia o residencia local de datos."
  },
  {
    "id": 525,
    "question": "Una empresa opera un centro de contacto local y necesita migrar a una solución basada en la nube con funciones de IA para mejorar la experiencia del usuario. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Wavelength",
      "AWS IAM Identity Center",
      "AWS Direct Connect",
      "Amazon Connect"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon Connect es un servicio de centro de contacto omnicanal en la nube con capacidades integradas de IA y aprendizaje automático."
  },
  {
    "id": 526,
    "question": "Una empresa necesita la capacidad de adquirir recursos cuando los necesita y liberarlos cuando ya no los necesita. ¿Qué concepto de AWS describe esto?",
    "options": [
      "Escalabilidad",
      "Sostenibilidad",
      "Elasticidad",
      "Excelencia operativa"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "La elasticidad es la capacidad de aprovisionar y liberar recursos automáticamente en función de la demanda actual."
  },
  {
    "id": 527,
    "question": "Una empresa desea utilizar instancias de Amazon EC2 para una carga de trabajo de producción estable que se ejecutará durante 1 año. ¿Cuál es la opción de compra más rentable?",
    "options": [
      "Hosts Dedicados",
      "Instancias Reservadas",
      "Instancias Bajo Demanda (On-Demand)",
      "Instancias Spot"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Instancias Reservadas ofrecen descuentos significativos a cambio de un compromiso de 1 o 3 años para cargas de trabajo estables y predecibles."
  },
  {
    "id": 528,
    "question": "Una empresa desea iniciar sesión de forma segura en instancias Linux de Amazon EC2. ¿Cómo puede lograrlo?",
    "options": [
      "Usar claves SSH.",
      "Usar una VPN.",
      "Usar cifrado de extremo a extremo.",
      "Usar Amazon Route 53."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Para conectarse de forma segura a instancias Linux de Amazon EC2 se utilizan pares de claves SSH (clave pública en la instancia y clave privada en el cliente)."
  },
  {
    "id": 529,
    "question": "Una empresa desea utilizar un servicio de cómputo sin servidor (serverless) para una aplicación. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Lambda",
      "AWS CloudFormation",
      "AWS Elastic Beanstalk",
      "Elastic Load Balancing"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Lambda es un servicio de cómputo sin servidor que ejecuta código en respuesta a eventos sin necesidad de aprovisionar ni administrar servidores."
  },
  {
    "id": 530,
    "question": "Una empresa desea una solución que ajuste automáticamente la cantidad de instancias de Amazon EC2 según la carga actual. ¿Qué oferta de AWS cumple con este requisito?",
    "options": [
      "Hosts Dedicados",
      "Grupos de ubicación (Placement groups)",
      "Grupos de Auto Scaling (Auto Scaling groups)",
      "Instancias Reservadas"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Los grupos de Auto Scaling de Amazon EC2 añaden o eliminan instancias automáticamente en respuesta a los cambios en la demanda."
  },
  {
    "id": 531,
    "question": "Una empresa necesita una conexión de red consistente con mínima latencia desde un centro de datos local hacia AWS para fuentes de datos en tiempo real. ¿Qué debe utilizar?",
    "options": [
      "AWS Direct Connect",
      "Internet público",
      "AWS VPN",
      "Amazon Connect"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Direct Connect establece una conexión de red privada y dedicada entre las instalaciones locales y AWS, proporcionando un rendimiento de red más consistente y menor latencia."
  },
  {
    "id": 532,
    "question": "Una empresa planea migrar aplicaciones personalizadas a AWS e implementarlas en diferentes tipos de instancias con varias configuraciones de CPU, memoria, almacenamiento y red. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Lambda",
      "Amazon Cognito",
      "Amazon Athena",
      "Amazon EC2"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon EC2 ofrece una amplia selección de tipos de instancias optimizadas con distintas combinaciones de CPU, memoria, almacenamiento y capacidad de red."
  },
  {
    "id": 533,
    "question": "Una empresa desea monitorear y bloquear solicitudes HTTP/HTTPS maliciosas dirigidas a sus distribuciones de Amazon CloudFront. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon GuardDuty",
      "Amazon Inspector",
      "AWS WAF",
      "Amazon Detective"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS WAF es un firewall de aplicaciones web que ayuda a proteger aplicaciones y distribuciones de CloudFront contra ataques comunes de la capa HTTP/HTTPS."
  },
  {
    "id": 534,
    "question": "¿Qué servicios de AWS pueden alojar bases de datos PostgreSQL? (Seleccione dos).",
    "options": [
      "Amazon S3",
      "Amazon Aurora",
      "Amazon EC2",
      "Amazon OpenSearch Service",
      "Amazon EFS"
    ],
    "correct": [
      1,
      2
    ],
    "multiple": true,
    "explanation": "PostgreSQL puede ejecutarse como servicio administrado en Amazon Aurora (compatible con PostgreSQL) o instalarse y autogestionarse en instancias de Amazon EC2."
  },
  {
    "id": 535,
    "question": "¿Qué servicio de AWS puede generar información que pueden utilizar los auditores externos?",
    "options": [
      "Amazon Cognito",
      "Amazon FSx",
      "AWS Config",
      "Amazon Inspector"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Config registra continuamente el historial de configuraciones de los recursos de AWS y evalúa el cumplimiento, generando registros útiles para auditorías."
  },
  {
    "id": 536,
    "question": "¿Qué servicio o característica de AWS requiere un proveedor de servicios de Internet (ISP) y una instalación de coubicación (colocation) para implementarse?",
    "options": [
      "AWS VPN",
      "Amazon Connect",
      "AWS Direct Connect",
      "Internet gateway"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Direct Connect establece una conexión física dedicada a través de una ubicación de Direct Connect (instalación de coubicación) y un proveedor de red o ISP."
  },
  {
    "id": 537,
    "question": "Una empresa desea que sus instancias de Amazon EC2 operen en un entorno de alta disponibilidad incluso durante un desastre natural en un área geográfica. ¿Qué solución cumple con este requisito?",
    "options": [
      "Usar instancias EC2 en múltiples Regiones de AWS.",
      "Usar instancias EC2 en múltiples ubicaciones de borde.",
      "Usar instancias EC2 en la misma Zona de Disponibilidad pero en diferentes Regiones.",
      "Usar CloudFront con EC2 como origen."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Implementar instancias EC2 en múltiples Regiones de AWS protege la aplicación frente a desastres naturales que afecten a toda un área geográfica."
  },
  {
    "id": 538,
    "question": "¿Qué servicio de AWS permite compartir archivos entre múltiples instancias de Amazon EC2?",
    "options": [
      "AWS Direct Connect",
      "AWS Snowball Edge",
      "AWS Backup",
      "Amazon Elastic File System (Amazon EFS)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon EFS proporciona un sistema de archivos NFS elástico y totalmente administrado que puede montarse simultáneamente en múltiples instancias de Amazon EC2."
  },
  {
    "id": 539,
    "question": "Una empresa necesita administrar múltiples inicios de sesión en cuentas de AWS dentro de la misma organización en AWS Organizations. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon VPC",
      "Amazon GuardDuty",
      "Amazon Cognito",
      "AWS IAM Identity Center"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS IAM Identity Center se integra directamente con AWS Organizations para administrar de forma centralizada el acceso único (SSO) a todas las cuentas de la organización."
  },
  {
    "id": 540,
    "question": "Una empresa utiliza Amazon WorkSpaces. ¿Qué tarea es responsabilidad de AWS según el modelo de responsabilidad compartida?",
    "options": [
      "Configurar MFA para cada usuario de WorkSpaces.",
      "Garantizar la seguridad ambiental y física de la infraestructura de AWS que aloja WorkSpaces.",
      "Proporcionar seguridad para las cuentas de usuario de WorkSpaces mediante IAM.",
      "Configurar CloudTrail para registrar llamadas a la API."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Bajo el modelo de responsabilidad compartida, AWS siempre es responsable de la seguridad física y ambiental de los centros de datos y la infraestructura subyacente."
  },
  {
    "id": 541,
    "question": "Una empresa está migrando su sitio web público a AWS y desea alojar el nombre de dominio en AWS. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Lambda",
      "Amazon Route 53",
      "Amazon CloudFront",
      "AWS Direct Connect"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Route 53 es el servicio de DNS en la nube de AWS que permite registrar nombres de dominio y enrutar el tráfico de Internet hacia los recursos."
  },
  {
    "id": 542,
    "question": "Una empresa utiliza un proveedor de identidad (IdP) de terceros y desea brindar a los empleados acceso a cuentas y servicios de AWS sin otro conjunto de credenciales de inicio de sesión. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Directory Service",
      "Amazon Cognito",
      "AWS IAM Identity Center",
      "AWS RAM"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Cognito admite la federación de identidades con proveedores de identidad (IdP) externos compatibles con SAML 2.0 y OpenID Connect."
  },
  {
    "id": 543,
    "question": "¿Qué combinación de servicios de AWS puede mover una base de datos relacional comercial a una base de datos de código abierto administrada por Amazon? (Seleccione dos).",
    "options": [
      "AWS DMS",
      "AWS SDKs",
      "AWS Schema Conversion Tool",
      "AWS Systems Manager",
      "Amazon EMR"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "Para migraciones heterogéneas de bases de datos, AWS Schema Conversion Tool (SCT) convierte el esquema y el código, y AWS DMS migra los datos."
  },
  {
    "id": 544,
    "question": "¿Qué servicio de AWS brinda a los usuarios acceso bajo demanda y de autoservicio a los informes de control de cumplimiento de AWS?",
    "options": [
      "AWS Config",
      "Amazon GuardDuty",
      "AWS Trusted Advisor",
      "AWS Artifact"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Artifact proporciona acceso de autoservicio bajo demanda a los informes de cumplimiento y seguridad de AWS."
  },
  {
    "id": 545,
    "question": "Una empresa ejecuta una carga de trabajo heredada en las instalaciones y desea migrarla a AWS sin realizar ningún cambio en la carga de trabajo. ¿Qué estrategia de migración es esta?",
    "options": [
      "Recompra (Repurchase)",
      "Cambio de plataforma (Replatform)",
      "Realojamiento (Rehost)",
      "Refactorización (Refactor)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El realojamiento (Rehost o 'lift-and-shift') consiste en mover aplicaciones a la nube sin realizar modificaciones en su arquitectura o código."
  },
  {
    "id": 546,
    "question": "Una empresa descubre que su aplicación CMS es incompatible con los entornos en la nube. ¿Qué estrategias de migración permiten migrarla con el MENOR esfuerzo? (Seleccione dos).",
    "options": [
      "Retirar (Retire)",
      "Realojamiento (Rehost)",
      "Recompra (Repurchase)",
      "Cambio de plataforma (Replatform)",
      "Refactorización (Refactor)"
    ],
    "correct": [
      1,
      2
    ],
    "multiple": true,
    "explanation": "Realojamiento (Rehost) y Recompra (Repurchase, por ejemplo pasando a un SaaS) requieren menos esfuerzo que refactorizar o cambiar de plataforma una aplicación incompatible."
  },
  {
    "id": 547,
    "question": "¿Cuáles de las siguientes son recomendaciones de prácticas recomendadas de AWS para IAM? (Seleccione dos).",
    "options": [
      "Usar el usuario raíz para el acceso diario.",
      "Usar claves de acceso en instancias EC2.",
      "Rotar las credenciales de forma regular.",
      "Crear claves de acceso compartidas para administradores.",
      "Configurar MFA."
    ],
    "correct": [
      2,
      4
    ],
    "multiple": true,
    "explanation": "Rotar credenciales regularmente y configurar la autenticación multifactor (MFA) son prácticas recomendadas fundamentales de seguridad en IAM."
  },
  {
    "id": 548,
    "question": "¿De qué opción es responsable AWS según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Configuración de red y firewall",
      "Cifrado de datos del lado del cliente",
      "Gestión de permisos de usuario",
      "Hardware e infraestructura"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS es responsable de la seguridad del hardware y la infraestructura global que ejecuta los servicios en la nube."
  },
  {
    "id": 549,
    "question": "Una empresa desea ejecutar una consulta de grafos sobre nombres, direcciones y transacciones de usuarios de tarjetas de crédito para detectar fraudes. ¿Qué servicio de base de datos de AWS cumple con este requisito?",
    "options": [
      "Amazon DocumentDB",
      "Amazon Timestream",
      "Amazon DynamoDB",
      "Amazon Neptune"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon Neptune es un servicio de base de datos de grafos totalmente administrado, ideal para detección de fraudes y análisis de relaciones complejas."
  },
  {
    "id": 550,
    "question": "¿Qué servicio de AWS proporciona capacidades de machine learning para detectar y analizar contenido en imágenes y videos?",
    "options": [
      "Amazon Connect",
      "Amazon Lightsail",
      "Amazon Personalize",
      "Amazon Rekognition"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon Rekognition utiliza aprendizaje profundo para analizar imágenes y videos, identificando objetos, personas, texto y contenido inapropiado."
  },
  {
    "id": 551,
    "question": "Una empresa desea rastrear, medir, revisar y pronosticar las emisiones contaminantes de sus aplicaciones de AWS. ¿Qué servicio o herramienta de AWS cumple con este requisito?",
    "options": [
      "AWS Health Dashboard",
      "Herramienta de huella de carbono del cliente de AWS (AWS customer carbon footprint tool)",
      "AWS Support Center",
      "Amazon QuickSight"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La herramienta de huella de carbono del cliente de AWS permite medir, revisar y pronosticar las emisiones de carbono asociadas al uso de AWS."
  },
  {
    "id": 552,
    "question": "¿Qué servicio de AWS brinda a los usuarios la capacidad de implementar configuraciones de infraestructura altamente repetibles?",
    "options": [
      "AWS CloudFormation",
      "AWS CodeDeploy",
      "AWS CodeBuild",
      "AWS Systems Manager"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS CloudFormation permite definir y aprovisionar infraestructura como código (IaC) mediante plantillas reutilizables y repetibles."
  },
  {
    "id": 553,
    "question": "Una empresa necesita brindar servicio al cliente mediante llamadas de voz y funciones de chat web. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon Aurora",
      "Amazon Connect",
      "Amazon WorkSpaces",
      "AWS Organizations"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Connect es un centro de contacto en la nube fácil de usar que admite llamadas de voz y chat web de forma omnicanal."
  },
  {
    "id": 554,
    "question": "¿Qué servicio de AWS está diseñado para manejar grandes cantidades de datos en un entorno de almacenamiento de datos (data warehouse)?",
    "options": [
      "Amazon RDS",
      "Amazon DynamoDB",
      "Amazon Redshift",
      "Amazon Aurora"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Redshift es un servicio de data warehouse en la nube rápido y totalmente administrado para analizar grandes volúmenes de datos."
  },
  {
    "id": 555,
    "question": "¿Qué servicio de AWS ayuda a prevenir ataques DDoS en la capa de red contra una aplicación web?",
    "options": [
      "AWS WAF",
      "AWS Firewall Manager",
      "Amazon GuardDuty",
      "AWS Shield"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Shield es un servicio administrado de protección contra ataques de denegación de servicio distribuido (DDoS) en las capas de red y transporte."
  },
  {
    "id": 556,
    "question": "¿Cuáles de las siguientes son ventajas de migrar a la nube de AWS? (Seleccione dos).",
    "options": [
      "Implementar todos los servicios de AWS en segundos.",
      "AWS asume toda la responsabilidad de la seguridad.",
      "Los usuarios experimentan mayor velocidad y agilidad.",
      "Los usuarios se benefician de economías de escala masivas.",
      "Trasladar el hardware del centro de datos a AWS."
    ],
    "correct": [
      2,
      3
    ],
    "multiple": true,
    "explanation": "Mayor velocidad y agilidad, junto con economías de escala masivas, son dos de las ventajas fundamentales de adoptar la nube de AWS."
  },
  {
    "id": 557,
    "question": "¿Qué servicio de cómputo de AWS brinda a los usuarios la capacidad de ejecutar contenedores de forma segura y confiable a escala?",
    "options": [
      "Amazon ECS",
      "Amazon Aurora",
      "Amazon Athena",
      "Amazon Polly"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon Elastic Container Service (Amazon ECS) es un servicio de orquestación de contenedores totalmente administrado para ejecutar contenedores a escala."
  },
  {
    "id": 558,
    "question": "¿Qué herramienta o característica de AWS actúa como un firewall de VPC a nivel de subred?",
    "options": [
      "Grupo de seguridad (Security group)",
      "ACL de red (Network ACL)",
      "Traffic Mirroring",
      "Internet gateway"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Una ACL de red (Network ACL) actúa como un firewall sin estado a nivel de subred dentro de una Amazon VPC."
  },
  {
    "id": 559,
    "question": "Una empresa ejecuta trabajos por lotes tolerantes a fallos que pueden manejar interrupciones y desea optimizar los costos. ¿Qué oferta de AWS cumple con este requisito?",
    "options": [
      "Amazon Macie",
      "Amazon Neptune",
      "Instancias Spot de Amazon EC2",
      "Instancias Bajo Demanda de Amazon EC2"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las instancias Spot de Amazon EC2 ofrecen importantes ahorros de costos y son ideales para cargas por lotes tolerantes a fallos e interrupciones."
  },
  {
    "id": 560,
    "question": "¿Qué servicio de AWS puede enviar alertas cuando se activa una alarma específica de Amazon CloudWatch?",
    "options": [
      "AWS CloudTrail",
      "Amazon SNS",
      "Amazon SQS",
      "Amazon EventBridge"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Simple Notification Service (Amazon SNS) permite enviar notificaciones (correo, SMS, etc.) automáticamente cuando se activa una alarma de CloudWatch."
  },
  {
    "id": 561,
    "question": "Un profesional de la nube desea un servicio DNS altamente disponible y escalable para su carga de trabajo en AWS. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon Route 53",
      "Amazon Lightsail",
      "AWS Amplify Hosting",
      "Amazon S3"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon Route 53 es un servicio web de Sistema de Nombres de Dominio (DNS) altamente disponible y escalable."
  },
  {
    "id": 562,
    "question": "Según el modelo de responsabilidad compartida de AWS, ¿qué tarea es responsabilidad del cliente?",
    "options": [
      "Mantener la infraestructura de AWS Lambda",
      "Actualizar el sistema operativo de Amazon DynamoDB",
      "Mantener la infraestructura de Amazon S3",
      "Actualizar el sistema operativo invitado en instancias de Amazon EC2"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "En Amazon EC2, el cliente es responsable de gestionar y actualizar el sistema operativo invitado (guest OS) y las aplicaciones instaladas."
  },
  {
    "id": 563,
    "question": "¿Qué tareas para las instancias de Amazon EC2 son responsabilidad de la empresa según el modelo de responsabilidad compartida? (Seleccione dos).",
    "options": [
      "Instalar y aplicar parches al hipervisor.",
      "Aplicar parches al sistema operativo invitado.",
      "Cifrar los datos en reposo en el almacenamiento asociado.",
      "Instalar el hardware físico y el cableado.",
      "Proporcionar seguridad física para las instancias EC2."
    ],
    "correct": [
      1,
      2
    ],
    "multiple": true,
    "explanation": "El cliente es responsable de aplicar parches al sistema operativo invitado y de cifrar sus datos, mientras que AWS gestiona el hipervisor y el hardware físico."
  },
  {
    "id": 564,
    "question": "Una empresa ejecuta MySQL en servidores locales autoadministrados y desea migrarlo a un servicio administrado de AWS. ¿Qué estrategia de migración es esta?",
    "options": [
      "Realojamiento (Rehost)",
      "Recompra (Repurchase)",
      "Refactorización (Refactor)",
      "Cambio de plataforma (Replatform)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "El cambio de plataforma (Replatform o 'lift-tinker-and-shift') implica realizar optimizaciones menores en la nube, como migrar a una base de datos administrada como Amazon RDS."
  },
  {
    "id": 565,
    "question": "Una empresa desea modernizar una aplicación monolítica dividiéndola en microservicios en AWS. ¿Qué estrategia de migración es esta?",
    "options": [
      "Realojamiento (Rehost)",
      "Recompra (Repurchase)",
      "Cambio de plataforma (Replatform)",
      "Refactorización (Refactor)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "La refactorización (Refactor o re-architect) consiste en rediseñar cómo se construye y ejecuta una aplicación, por ejemplo pasando de monolito a microservicios."
  },
  {
    "id": 566,
    "question": "Una empresa desea un seguimiento detallado de sus costos en la nube por departamento y proyecto. ¿Qué característica o servicio de AWS cumple con este requisito?",
    "options": [
      "Facturación consolidada",
      "Etiquetas de asignación de costos (Cost allocation tags)",
      "AWS Marketplace",
      "AWS Budgets"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las etiquetas de asignación de costos permiten categorizar y rastrear detalladamente los gastos de AWS por departamento, proyecto o centro de costos."
  },
  {
    "id": 567,
    "question": "Un usuario desea invocar una función de AWS Lambda cuando una instancia de Amazon EC2 entra en estado 'stopping'. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon EventBridge",
      "AWS Config",
      "Amazon SNS",
      "AWS CloudFormation"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon EventBridge captura eventos de cambio de estado de servicios de AWS (como EC2) y los enruta a destinos como funciones de AWS Lambda."
  },
  {
    "id": 568,
    "question": "Una empresa tiene una base de datos MariaDB local y desea alojarla en AWS con la MENOR sobrecarga operativa. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon RDS",
      "Amazon Neptune",
      "Amazon S3",
      "Amazon DynamoDB"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon RDS admite MariaDB de forma nativa como servicio administrado, reduciendo al mínimo la sobrecarga operativa de administración de bases de datos."
  },
  {
    "id": 569,
    "question": "¿Qué servicio o característica de AWS admite la gobernanza, el cumplimiento y la auditoría de riesgos de las cuentas de AWS?",
    "options": [
      "MFA",
      "AWS Lambda",
      "Amazon SNS",
      "AWS CloudTrail"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra y supervisa continuamente la actividad de las cuentas de AWS, facilitando la gobernanza, el cumplimiento y la auditoría de riesgos."
  },
  {
    "id": 570,
    "question": "¿Qué principio de diseño de la nube de AWS utiliza una empresa cuando implementa AWS CloudTrail?",
    "options": [
      "Activar la trazabilidad (Activate traceability).",
      "Utilizar arquitecturas de cómputo sin servidor.",
      "Realizar operaciones como código.",
      "Volverse global en minutos."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Implementar AWS CloudTrail permite monitorear, alertar y auditar acciones y cambios en el entorno en tiempo real, cumpliendo el principio de activar la trazabilidad."
  },
  {
    "id": 571,
    "question": "Una empresa necesita un servicio de detección de amenazas para monitorear continuamente las cuentas de AWS, las cargas de trabajo y los buckets de S3 en busca de actividad maliciosa. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Shield",
      "AWS Firewall Manager",
      "Amazon GuardDuty",
      "Amazon Inspector"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon GuardDuty es un servicio de detección inteligente de amenazas que monitorea continuamente cuentas, cargas de trabajo y datos en Amazon S3."
  },
  {
    "id": 572,
    "question": "Una empresa está llevando a cabo una transformación organizacional para responder mejor a las consultas y comentarios de los clientes según AWS CAF. ¿Qué tarea debe realizar?",
    "options": [
      "Realinear los equipos para centrarse en productos y flujos de valor.",
      "Crear nuevas propuestas de valor con nuevos productos.",
      "Utilizar una nueva plataforma de datos y análisis.",
      "Migrar y modernizar la infraestructura heredada."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "La transformación organizacional en AWS CAF recomienda realinear los equipos en torno a productos y flujos de valor para agilizar la respuesta a los clientes."
  },
  {
    "id": 573,
    "question": "Una empresa desea ajustar el tamaño (rightsize) de sus instancias de Amazon EC2. ¿Qué cambio de configuración cumplirá este requisito con la MENOR sobrecarga operativa?",
    "options": [
      "Agregar instancias EC2 en otra Zona de Disponibilidad.",
      "Cambiar el tamaño y el tipo de las instancias EC2 según la utilización.",
      "Convertir el método de pago de Bajo Demanda a Savings Plans.",
      "Volver a aprovisionar las instancias EC2 con un tipo de instancia más grande."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "El ajuste de tamaño (rightsizing) consiste en adaptar el tamaño y tipo de instancia EC2 a la utilización real de la carga de trabajo para optimizar rendimiento y costos."
  },
  {
    "id": 574,
    "question": "¿Qué servicio de AWS admite la funcionalidad de registro de usuarios y autenticación para aplicaciones móviles y web?",
    "options": [
      "Amazon Cognito",
      "AWS Config",
      "Amazon GuardDuty",
      "AWS Systems Manager"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon Cognito gestiona el registro, inicio de sesión y control de acceso de usuarios para aplicaciones web y móviles."
  },
  {
    "id": 575,
    "question": "¿Qué beneficio de la nube de AWS ayuda a las empresas a lograr costos de uso más bajos debido al uso agregado de todos los usuarios de AWS?",
    "options": [
      "Sin necesidad de adivinar la capacidad",
      "Capacidad de expandirse globalmente en minutos",
      "Economías de escala",
      "Mayor velocidad y agilidad"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las economías de escala permiten a AWS reducir costos gracias al volumen masivo de uso agregado de todos sus clientes, trasladando esos ahorros a los usuarios."
  },
  {
    "id": 576,
    "question": "¿Qué tarea es responsabilidad del cliente según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Aplicar parches al sistema operativo de Amazon DynamoDB.",
      "Asegurar las ubicaciones de borde de Amazon CloudFront permitiendo acceso físico según el principio de privilegio mínimo.",
      "Proteger el hardware que ejecuta los servicios de AWS.",
      "Usar AWS Identity and Access Management (IAM) según el principio de privilegio mínimo."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "El cliente es responsable de la seguridad 'en' la nube, lo que incluye configurar y administrar permisos en AWS IAM siguiendo el principio de privilegio mínimo."
  },
  {
    "id": 577,
    "question": "Una empresa desea administrar sus recursos en la nube mediante plantillas de infraestructura como código (IaC) y necesita cumplir con requisitos de cumplimiento normativo. ¿Qué servicio de AWS debe usar?",
    "options": [
      "AWS Artifact",
      "AWS Resource Explorer",
      "AWS License Manager",
      "AWS Service Catalog"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Service Catalog permite crear y administrar catálogos de servicios de TI aprobados mediante plantillas IaC, garantizando gobernanza y cumplimiento."
  },
  {
    "id": 578,
    "question": "Un administrador de sistemas desea monitorear la utilización de CPU de las instancias de Amazon EC2 de una empresa. ¿Qué servicio de AWS puede proporcionar esta información?",
    "options": [
      "AWS Config",
      "AWS Trusted Advisor",
      "AWS CloudTrail",
      "Amazon CloudWatch"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon CloudWatch recopila y monitorea métricas de rendimiento en tiempo real de las instancias EC2, incluida la utilización de CPU."
  },
  {
    "id": 579,
    "question": "Una empresa desea migrar toda su infraestructura local a la nube de AWS. Antes de la migración, quiere estimar los costos de ejecutar su infraestructura tal como está. ¿Qué servicio o principio de AWS debe usar?",
    "options": [
      "AWS Pricing Calculator",
      "AWS Well-Architected Framework",
      "Modelo de responsabilidad compartida de AWS",
      "AWS Cloud Adoption Framework (AWS CAF)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Pricing Calculator permite estimar los costos mensuales proyectados de ejecutar la infraestructura en AWS antes de realizar la migración."
  },
  {
    "id": 580,
    "question": "Un proveedor de software independiente (ISV) desea entregar y compartir sus Amazon Machine Images (AMIs) personalizadas con clientes potenciales. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Marketplace",
      "AWS Data Exchange",
      "Amazon EC2",
      "AWS Organizations"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Marketplace es un catálogo digital que permite a los ISV distribuir, licenciar y monetizar sus AMIs y soluciones de software con clientes de AWS."
  },
  {
    "id": 581,
    "question": "¿Qué componente debe adjuntarse a una VPC para habilitar el acceso entrante desde Internet?",
    "options": [
      "NAT gateway",
      "VPC endpoint",
      "Conexión VPN",
      "Internet gateway"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Un Internet Gateway (IGW) permite la comunicación entrante y saliente entre las instancias en subredes públicas de una VPC e Internet."
  },
  {
    "id": 582,
    "question": "¿Qué servicio de AWS respalda la capacidad de una empresa para tratar la infraestructura como código?",
    "options": [
      "AWS CodeDeploy",
      "AWS Elastic Beanstalk",
      "Amazon API Gateway",
      "AWS CloudFormation"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS CloudFormation permite modelar y aprovisionar recursos de AWS mediante plantillas declarativas en JSON o YAML (infraestructura como código)."
  },
  {
    "id": 583,
    "question": "Una empresa está desarrollando una aplicación que recibirá millones de consultas de base de datos por segundo y necesita que el almacén de datos escale para cubrir esa demanda. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon DynamoDB",
      "AWS Cloud9",
      "Amazon ElastiCache for Memcached",
      "Amazon Neptune"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon DynamoDB es una base de datos NoSQL sin servidor diseñada para escalar automáticamente y ofrecer latencia de milisegundos de un solo dígito a cualquier escala."
  },
  {
    "id": 584,
    "question": "Un usuario de AWS desea detectar de forma proactiva cuándo una instancia o cuenta podría estar comprometida o si existen amenazas de ataques. ¿Qué servicio de AWS debe elegir?",
    "options": [
      "Amazon GuardDuty",
      "AWS WAF",
      "AWS Shield",
      "Amazon Inspector"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon GuardDuty es un servicio de detección inteligente de amenazas que monitorea continuamente cuentas y cargas de trabajo en busca de actividad maliciosa."
  },
  {
    "id": 585,
    "question": "¿Qué plan de AWS Support proporciona el conjunto completo de comprobaciones de AWS Trusted Advisor al MENOR costo?",
    "options": [
      "AWS Developer Support",
      "AWS Business Support",
      "AWS Enterprise On-Ramp Support",
      "AWS Enterprise Support"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Business Support es el plan de menor costo que incluye acceso al conjunto completo de comprobaciones de AWS Trusted Advisor."
  },
  {
    "id": 586,
    "question": "La aplicación de una empresa se ejecuta en instancias de Amazon EC2. La empresa planea una migración parcial a una arquitectura sin servidor el próximo año y desea pagar los recursos por adelantado. ¿Qué opción de compra de AWS optimizará sus costos?",
    "options": [
      "Instancias Reservadas Convertibles",
      "Instancias Spot",
      "EC2 Instance Savings Plans",
      "Compute Savings Plan"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Compute Savings Plans ofrece la máxima flexibilidad y aplica descuentos automáticamente en Amazon EC2, AWS Lambda y AWS Fargate."
  },
  {
    "id": 587,
    "question": "Una empresa minorista está creando una nueva aplicación móvil y evalúa si hacerlo en un centro de datos local o en la nube de AWS. ¿Cuáles son los beneficios de crear esta aplicación en la nube de AWS? (Seleccione dos).",
    "options": [
      "Un gran gasto de capital inicial y bajos gastos variables",
      "Mayor velocidad para probar nuevos proyectos",
      "Control completo sobre la seguridad física de la infraestructura",
      "Flexibilidad para escalar en minutos a medida que la aplicación se vuelve popular",
      "Capacidad de elegir los centros de datos específicos que alojarán los servidores de la aplicación"
    ],
    "correct": [
      1,
      3
    ],
    "multiple": true,
    "explanation": "La nube de AWS ofrece mayor agilidad para experimentar con nuevos proyectos y elasticidad para escalar recursos en minutos según la demanda."
  },
  {
    "id": 588,
    "question": "Una empresa debe archivar sus documentos utilizando un modelo de escritura única y lectura múltiple (WORM) para cumplir con obligaciones legales y normativas. ¿Qué característica de Amazon S3 puede usar?",
    "options": [
      "S3 Versioning",
      "Política de bucket de S3",
      "S3 Glacier Vault Lock",
      "Eliminación con autenticación multifactor (MFA Delete) de S3"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "S3 Glacier Vault Lock permite aplicar controles de cumplimiento WORM (Write-Once-Read-Many) que impiden modificar o eliminar archivos bloqueados."
  },
  {
    "id": 589,
    "question": "Una empresa tiene cargas de trabajo por lotes que deben ejecutarse durante períodos cortos en Amazon EC2. Las cargas pueden tolerar interrupciones y reanudarse donde terminaron. ¿Cuál es la opción de compra de EC2 MÁS rentable?",
    "options": [
      "Instancias Reservadas",
      "Instancias Spot",
      "Instancias Dedicadas",
      "Instancias Bajo Demanda (On-Demand)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las instancias Spot aprovechan capacidad no utilizada de EC2 con descuentos de hasta el 90%, ideales para cargas por lotes tolerantes a interrupciones."
  },
  {
    "id": 590,
    "question": "Una empresa necesita implementar una base de datos PostgreSQL en Amazon RDS que sea altamente disponible y tolerante a fallos. ¿Qué solución de AWS debe utilizar?",
    "options": [
      "Amazon RDS con una sola Zona de Disponibilidad",
      "Instantáneas (snapshots) de Amazon RDS",
      "Amazon RDS con múltiples Zonas de Disponibilidad (Multi-AZ)",
      "AWS Database Migration Service (AWS DMS)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon RDS Multi-AZ crea una réplica en espera síncrona en otra Zona de Disponibilidad con conmutación por error automática para alta disponibilidad."
  },
  {
    "id": 591,
    "question": "¿Cuál es la forma MÁS segura de almacenar contraseñas en AWS?",
    "options": [
      "Almacenar contraseñas en un bucket de Amazon S3.",
      "Almacenar contraseñas como parámetros de AWS CloudFormation.",
      "Almacenar contraseñas en AWS Storage Gateway.",
      "Almacenar contraseñas en AWS Secrets Manager."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Secrets Manager cifra las credenciales en reposo con AWS KMS y permite rotarlas y administrarlas de forma segura y centralizada."
  },
  {
    "id": 592,
    "question": "¿Qué afirmaciones describen con precisión las relaciones entre los componentes de la infraestructura global de AWS? (Seleccione dos).",
    "options": [
      "Hay más Regiones de AWS que Zonas de Disponibilidad.",
      "Hay más ubicaciones de borde (edge locations) que Regiones de AWS.",
      "Una ubicación de borde es una Zona de Disponibilidad.",
      "Hay más Regiones de AWS que ubicaciones de borde.",
      "Hay más Zonas de Disponibilidad que Regiones de AWS."
    ],
    "correct": [
      1,
      4
    ],
    "multiple": true,
    "explanation": "Cada Región de AWS contiene múltiples Zonas de Disponibilidad, y AWS opera muchas más ubicaciones de borde globales que Regiones."
  },
  {
    "id": 593,
    "question": "¿Qué servicio de AWS proporciona resolución de DNS?",
    "options": [
      "Amazon CloudFront",
      "Amazon VPC",
      "Amazon Route 53",
      "AWS Direct Connect"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Route 53 es el servicio web de Sistema de Nombres de Dominio (DNS) altamente disponible y escalable de AWS."
  },
  {
    "id": 594,
    "question": "Una empresa necesita alojar una aplicación en un área geográfica específica para cumplir con regulaciones. ¿Qué característica de la infraestructura global de AWS le ayudará a cumplir este requisito?",
    "options": [
      "Escalabilidad",
      "Huella global (Global footprint)",
      "Disponibilidad",
      "Rendimiento"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las Regiones y Zonas de Disponibilidad de AWS permiten alojar aplicaciones en una ubicación geográfica específica manteniendo alta disponibilidad y cumplimiento normativo."
  },
  {
    "id": 595,
    "question": "Una empresa de comercio electrónico planea trasladar su carga de trabajo del centro de datos a la nube de AWS para admitir patrones de uso altamente dinámicos. ¿Qué beneficios hacen que AWS sea rentable para esta migración? (Seleccione dos).",
    "options": [
      "Fiabilidad",
      "Seguridad",
      "Elasticidad",
      "Recursos de pago por uso (Pay-as-you-go)",
      "Alta disponibilidad"
    ],
    "correct": [
      2,
      3
    ],
    "multiple": true,
    "explanation": "La elasticidad permite escalar recursos según la demanda variable y el modelo de pago por uso asegura pagar únicamente por lo consumido."
  },
  {
    "id": 596,
    "question": "Al diseñar cargas de trabajo en AWS para que sigan operativas incluso cuando haya fallos de componentes, ¿cuál es una práctica recomendada de AWS?",
    "options": [
      "Realizar pruebas trimestrales de recuperación ante desastres.",
      "Colocar el componente principal en la región us-east-1.",
      "Diseñar para la conmutación por error automática hacia recursos en buen estado.",
      "Diseñar las cargas de trabajo para que quepan en una sola instancia de Amazon EC2."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Diseñar para la conmutación por error automática hacia recursos saludables minimiza el tiempo de inactividad y garantiza alta disponibilidad."
  },
  {
    "id": 597,
    "question": "¿Cuál de las siguientes acciones puede realizar AWS Pricing Calculator?",
    "options": [
      "Proyectar costos mensuales de AWS.",
      "Calcular costos históricos de AWS.",
      "Proporcionar información detallada sobre las estrategias de precios de AWS.",
      "Dar a los usuarios acceso a sus facturas mensuales."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Pricing Calculator permite modelar arquitecturas y proyectar los costos mensuales estimados antes de implementarlas en AWS."
  },
  {
    "id": 598,
    "question": "¿Qué solución de AWS permite a las empresas utilizar protocolos como NFS para almacenar y recuperar objetos en Amazon S3?",
    "options": [
      "Amazon FSx for Lustre",
      "AWS Storage Gateway volume gateway",
      "AWS Storage Gateway file gateway",
      "Amazon Elastic File System (Amazon EFS)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Storage Gateway File Gateway permite almacenar y recuperar objetos en Amazon S3 utilizando protocolos de archivos estándar como NFS y SMB."
  },
  {
    "id": 599,
    "question": "Un usuario ha recibido permiso para cambiar su propia contraseña de usuario de IAM. ¿Qué servicios de AWS puede utilizar para cambiar la contraseña? (Seleccione dos).",
    "options": [
      "AWS Command Line Interface (AWS CLI)",
      "AWS Key Management Service (AWS KMS)",
      "AWS Management Console",
      "AWS Resource Access Manager (AWS RAM)",
      "AWS Secrets Manager"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "Un usuario de IAM con los permisos adecuados puede cambiar su propia contraseña a través de la AWS Management Console o mediante la AWS CLI."
  },
  {
    "id": 600,
    "question": "¿Qué tarea es responsabilidad del cliente según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Aplicar parches a un sistema operativo invitado implementado en una instancia de Amazon EC2.",
      "Controlar el acceso físico a un centro de datos de AWS.",
      "Controlar el acceso al hardware subyacente de AWS.",
      "Aplicar parches a un sistema operativo host implementado en Amazon S3."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "En Amazon EC2, el cliente es responsable de gestionar y aplicar parches al sistema operativo invitado y al software instalado."
  },
  {
    "id": 601,
    "question": "¿Qué servicio o característica de AWS proporciona un firewall a nivel de subred dentro de una VPC?",
    "options": [
      "Grupo de seguridad (Security group)",
      "ACL de red (Network ACL)",
      "Interfaz de red elástica (Elastic network interface)",
      "AWS WAF"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Network ACLs actúan como firewalls sin estado a nivel de subred dentro de una VPC para permitir o denegar tráfico entrante y saliente."
  },
  {
    "id": 602,
    "question": "Una empresa desea utilizar análisis de video automatizado para identificar a los empleados que acceden a sus oficinas. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon Rekognition",
      "Amazon Polly",
      "Amazon Cognito",
      "AWS Lambda"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon Rekognition proporciona análisis automatizado de imágenes y videos, incluido reconocimiento facial para identificar personas."
  },
  {
    "id": 603,
    "question": "Una empresa necesita alojar un servidor web en instancias de Amazon EC2 durante al menos 1 año y el servidor web no puede tolerar interrupciones. ¿Qué opción de compra de EC2 cumplirá estos requisitos de manera MÁS rentable?",
    "options": [
      "Instancias Bajo Demanda (On-Demand)",
      "Instancias Reservadas con pago inicial parcial (Partial Upfront)",
      "Instancias Spot",
      "Instancias Reservadas sin pago inicial (No Upfront)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Instancias Reservadas Partial Upfront garantizan disponibilidad continua durante 1 año y ofrecen un mayor descuento total que las No Upfront."
  },
  {
    "id": 604,
    "question": "¿Qué pautas son prácticas recomendadas para usar AWS Identity and Access Management (IAM)? (Seleccione dos).",
    "options": [
      "Compartir claves de acceso.",
      "Crear usuarios de IAM individuales.",
      "Usar políticas en línea en lugar de políticas administradas por el cliente.",
      "Otorgar privilegios máximos a los usuarios de IAM.",
      "Usar grupos para asignar permisos a los usuarios de IAM."
    ],
    "correct": [
      1,
      4
    ],
    "multiple": true,
    "explanation": "Crear usuarios individuales de IAM y asignar permisos a través de grupos son prácticas recomendadas clave para la seguridad y administración en IAM."
  },
  {
    "id": 605,
    "question": "¿Qué ventaja de la computación en la nube permite a los usuarios escalar recursos hacia arriba y hacia abajo según la carga que soporta una aplicación?",
    "options": [
      "Expandirse globalmente en minutos",
      "Dejar de adivinar la capacidad",
      "Beneficiarse de economías de escala masivas",
      "Cambiar gastos fijos por gastos variables"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "'Dejar de adivinar la capacidad' permite escalar recursos dinámicamente hacia arriba o hacia abajo según la demanda real de la aplicación."
  },
  {
    "id": 606,
    "question": "Una empresa solicita informes de Payment Card Industry (PCI) que validen la eficacia operativa de los controles de seguridad de AWS. ¿Cómo debe obtener estos informes?",
    "options": [
      "Contactar a AWS Support.",
      "Descargar los informes desde AWS Artifact.",
      "Descargar los informes desde AWS Security Hub.",
      "Contactar a un Administrador Técnico de Cuentas (TAM) de AWS."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Artifact proporciona acceso de autoservicio bajo demanda a los informes de seguridad y cumplimiento de AWS, incluidos los informes PCI y SOC."
  },
  {
    "id": 607,
    "question": "Una empresa de comercio electrónico desea distribuir el tráfico entre las instancias de Amazon EC2 que alojan su sitio web. ¿Qué servicio o recurso de AWS cumple con estos requisitos?",
    "options": [
      "Application Load Balancer",
      "AWS WAF",
      "AWS CloudHSM",
      "AWS Direct Connect"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Application Load Balancer (ALB) distribuye el tráfico HTTP/HTTPS entrante entre múltiples instancias EC2 en distintas Zonas de Disponibilidad."
  },
  {
    "id": 608,
    "question": "¿Qué servicios o características de AWS forman la infraestructura global de la nube de AWS? (Seleccione dos).",
    "options": [
      "Zonas de Disponibilidad (Availability Zones)",
      "Amazon ElastiCache",
      "Regiones de AWS (AWS Regions)",
      "Amazon S3",
      "Amazon VPC"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "Las Regiones de AWS y las Zonas de Disponibilidad son los componentes fundamentales de la infraestructura física global de AWS."
  },
  {
    "id": 609,
    "question": "Según el modelo de responsabilidad compartida de AWS, ¿cuáles de las siguientes son responsabilidades de AWS? (Seleccione dos).",
    "options": [
      "Infraestructura de red y virtualización de la infraestructura",
      "Seguridad de los datos de la aplicación",
      "Sistemas operativos invitados",
      "Seguridad física del hardware",
      "Credenciales y políticas"
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "AWS es responsable de la seguridad 'de' la nube, lo que incluye la infraestructura de red, la capa de virtualización y la seguridad física del hardware."
  },
  {
    "id": 610,
    "question": "Una empresa utiliza Amazon Aurora como servicio de base de datos y desea cifrar sus bases de datos y copias de seguridad. ¿Qué parte administra el cifrado de los clústeres y las instantáneas según el modelo de responsabilidad compartida?",
    "options": [
      "AWS",
      "La empresa",
      "Socios de AWS Marketplace",
      "Socios externos"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La empresa (el cliente) es responsable de habilitar y administrar el cifrado de sus datos, clústeres e instantáneas en Amazon Aurora."
  },
  {
    "id": 611,
    "question": "Una empresa aloja una aplicación web en instancias de Amazon EC2 y desea implementar condiciones personalizadas para filtrar y controlar el tráfico web entrante. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon GuardDuty",
      "AWS WAF",
      "Amazon Macie",
      "AWS Shield"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS WAF permite definir reglas personalizadas (Web ACLs) para filtrar y controlar el tráfico HTTP/HTTPS entrante hacia aplicaciones web."
  },
  {
    "id": 612,
    "question": "Una empresa desea mantener el rendimiento del ancho de banda y proporcionar una experiencia de red más consistente que las conexiones basadas en Internet público. ¿Qué servicio de AWS debe elegir?",
    "options": [
      "AWS VPN",
      "AWS Direct Connect",
      "Amazon Connect",
      "Amazon CloudFront"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Direct Connect establece una conexión de red privada y dedicada que evita el Internet público, brindando ancho de banda y rendimiento más consistentes."
  },
  {
    "id": 613,
    "question": "Una empresa tiene una carga de trabajo temporal y variable que requiere instancias de Amazon EC2 para manejar ráfagas cortas de trabajo que no pueden detenerse antes de finalizar. ¿Qué opción de compra cumple con estos requisitos?",
    "options": [
      "Instancias Spot",
      "Instancias Bajo Demanda (On-Demand)",
      "Savings Plan",
      "Instancias Reservadas"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las instancias On-Demand son ideales para cargas temporales y variables que no pueden interrumpirse, sin requerir compromisos a largo plazo."
  },
  {
    "id": 614,
    "question": "Los empleados de una empresa trabajan desde casa y la empresa desea que utilicen sus dispositivos personales para conectarse a una estación de trabajo administrada en la nube de AWS. ¿Qué servicio de AWS debe usar?",
    "options": [
      "Amazon WorkSpaces",
      "AWS Cloud9",
      "AWS Outposts",
      "Amazon Lightsail"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon WorkSpaces es un servicio administrado de escritorio como servicio (DaaS) que permite acceder de forma segura a escritorios virtuales Windows o Linux desde cualquier dispositivo."
  },
  {
    "id": 615,
    "question": "Una empresa necesita usar sintaxis SQL para realizar una consulta directa de objetos en un bucket de Amazon S3. ¿Qué servicio de AWS puede usar?",
    "options": [
      "AWS Glue",
      "Amazon Athena",
      "AWS Lambda",
      "Amazon Kinesis"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Athena es un servicio de consultas interactivas sin servidor que permite analizar datos directamente en Amazon S3 usando SQL estándar."
  },
  {
    "id": 616,
    "question": "Una empresa utiliza Amazon RDS para una base de datos de productos y desea garantizar que la base de datos sea altamente disponible. ¿Qué característica de Amazon RDS cumple con este requisito?",
    "options": [
      "Réplicas de lectura (Read replicas)",
      "Implementación azul/verde (Blue/green deployment)",
      "Implementación Multi-AZ",
      "Instancias Reservadas"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "La implementación Multi-AZ de Amazon RDS mantiene una réplica síncrona en otra Zona de Disponibilidad con conmutación por error automática."
  },
  {
    "id": 617,
    "question": "¿Qué servicio de AWS proporciona cómputo sin servidor (serverless) para usar con contenedores?",
    "options": [
      "Amazon Simple Queue Service (Amazon SQS)",
      "AWS Fargate",
      "AWS Elastic Beanstalk",
      "Amazon SageMaker"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Fargate es un motor de cómputo sin servidor para contenedores compatible con Amazon ECS y Amazon EKS."
  },
  {
    "id": 618,
    "question": "Una empresa utiliza varias cuentas de AWS para diferentes equipos y el equipo de finanzas desea recibir una sola factura para todas las cuentas. ¿Qué servicio o herramienta de AWS debe usar?",
    "options": [
      "AWS Organizations",
      "AWS Trusted Advisor",
      "Cost Explorer",
      "AWS Budgets"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Organizations ofrece facturación consolidada, permitiendo recibir una única factura unificada para todas las cuentas miembro."
  },
  {
    "id": 619,
    "question": "Una empresa necesita un firewall que controle las conexiones de red hacia y desde una sola instancia de Amazon EC2 sin afectar a otras instancias en la misma subred. ¿Qué servicio o característica de AWS puede usar?",
    "options": [
      "ACL de red (Network ACL)",
      "AWS WAF",
      "Tabla de rutas (Route table)",
      "Grupo de seguridad (Security group)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Los grupos de seguridad actúan como firewalls virtuales con estado a nivel de instancia EC2 individual."
  },
  {
    "id": 620,
    "question": "Una empresa planea usar instancias de Amazon EC2 como servidores web que la mayoría de los clientes solo utilizarán durante ciertas horas del día. ¿Cómo debe implementar las instancias EC2 para lograr el MENOR costo operativo?",
    "options": [
      "En múltiples Zonas de Disponibilidad",
      "En un grupo de Auto Scaling",
      "En un grupo de ubicación (placement group)",
      "En subredes privadas"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Un grupo de Auto Scaling ajusta automáticamente la cantidad de instancias EC2 según la demanda, reduciendo instancias en horas de baja actividad para minimizar costos."
  },
  {
    "id": 621,
    "question": "¿Qué beneficio es siempre gratuito con AWS, independientemente del plan de AWS Support del usuario?",
    "options": [
      "AWS Developer Support",
      "Foros de desarrolladores de AWS (AWS Developer Forums)",
      "Gestión programática de casos",
      "Administrador Técnico de Cuentas (TAM) de AWS"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Los foros comunitarios de desarrolladores de AWS (y AWS re:Post) son siempre gratuitos para todos los usuarios sin necesidad de un plan de soporte de pago."
  },
  {
    "id": 622,
    "question": "Una empresa utiliza instancias de Amazon EC2 para ejecutar una aplicación que debe estar disponible y ejecutándose continuamente durante tres o más años. ¿Qué tipo de instancia EC2 debe comprar para obtener un descuento?",
    "options": [
      "Instancias Reservadas",
      "Instancias Spot",
      "Instancias Bajo Demanda (On-Demand)",
      "EC2 Fleet"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las Instancias Reservadas ofrecen descuentos significativos (hasta 75%) a cambio de un compromiso de 1 o 3 años para cargas continuas y predecibles."
  },
  {
    "id": 623,
    "question": "Una empresa necesita realizar una auditoría de la actividad reciente de su cuenta de AWS para investigar quién inició un evento y qué acciones se realizaron. ¿Qué servicio de AWS debe utilizar?",
    "options": [
      "AWS Config",
      "Amazon Rekognition",
      "AWS CloudTrail",
      "Amazon Simple Notification Service (Amazon SNS)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra las llamadas a la API realizadas en una cuenta de AWS, permitiendo auditar quién realizó cada acción y cuándo."
  },
  {
    "id": 624,
    "question": "¿Qué principios de diseño están incluidos en el pilar de Fiabilidad del AWS Well-Architected Framework? (Seleccione dos).",
    "options": [
      "Recuperarse automáticamente de los fallos.",
      "Otorgar a todos acceso para aumentar las cuotas de servicio de AWS.",
      "Dejar de adivinar la capacidad.",
      "Diseñar aplicaciones para que se ejecuten en una sola Zona de Disponibilidad.",
      "Planificar el aumento de cuotas de servicio primero en una Región secundaria de AWS."
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "Recuperarse automáticamente de los fallos y dejar de adivinar la capacidad son principios de diseño clave del pilar de Fiabilidad."
  },
  {
    "id": 625,
    "question": "Una empresa necesita usar tecnología de AWS para implementar un sitio web estático. ¿Qué solución cumple este requisito con la MENOR sobrecarga operativa?",
    "options": [
      "Implementar el sitio web en Amazon EC2.",
      "Alojar el sitio web en AWS Elastic Beanstalk.",
      "Implementar el sitio web con Amazon Lightsail.",
      "Alojar el sitio web en Amazon S3."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon S3 permite alojar sitios web estáticos directamente sin administrar servidores, ofreciendo la menor sobrecarga operativa y bajo costo."
  },
  {
    "id": 626,
    "question": "¿Qué recomendación puede proporcionar AWS Cost Explorer para ayudar a reducir costos?",
    "options": [
      "Usar un motor de base de datos específico.",
      "Cambiar el lenguaje de programación de una aplicación.",
      "Implementar un sistema operativo específico.",
      "Terminar una instancia inactiva."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Cost Explorer analiza el uso histórico y proporciona recomendaciones de ajuste de tamaño, como terminar instancias inactivas o infrautilizadas."
  },
  {
    "id": 627,
    "question": "Una empresa desea implementar una aplicación en múltiples Zonas de Disponibilidad dentro de una sola Región de AWS. ¿Qué beneficio proporcionará esta implementación?",
    "options": [
      "Rendimiento de conexión mejorado para clientes globales",
      "Arquitectura resiliente y una solución altamente disponible",
      "Reducción de los costos generales de almacenamiento de datos",
      "Capacidad de apagar una Zona de Disponibilidad durante períodos de baja demanda"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Implementar en múltiples Zonas de Disponibilidad dentro de una Región proporciona redundancia física, tolerancia a fallos y alta disponibilidad."
  },
  {
    "id": 628,
    "question": "¿Qué servicio de AWS pueden usar las empresas para suscribirse a fuentes RSS con actualizaciones sobre todos los problemas de los servicios de AWS?",
    "options": [
      "Amazon Simple Notification Service (Amazon SNS)",
      "AWS Health Dashboard",
      "AWS Config",
      "AWS CodeCommit"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Health Dashboard ofrece visibilidad sobre el estado de los servicios de AWS y permite suscribirse a fuentes RSS para recibir actualizaciones en tiempo real."
  },
  {
    "id": 629,
    "question": "¿Qué plazo de compromiso de Instancias Reservadas de Amazon EC2 brindará a los usuarios el MAYOR ahorro de costos?",
    "options": [
      "1 año",
      "2 años",
      "3 años",
      "5 años"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "En Amazon EC2 los plazos estándar de Instancias Reservadas son de 1 año y 3 años; el compromiso de 3 años ofrece el mayor descuento disponible."
  },
  {
    "id": 630,
    "question": "Una empresa ejecuta análisis de big data y cálculos paralelos masivos en sus servidores de prueba y desarrollo en AWS y puede tolerar interrupciones ocasionales. ¿Cuál es la opción de compra de Amazon EC2 MÁS rentable?",
    "options": [
      "Instancias Bajo Demanda (On-Demand)",
      "Instancias Spot",
      "Instancias Reservadas",
      "Savings Plans"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las instancias Spot ofrecen hasta un 90% de descuento y son ideales para cargas tolerantes a interrupciones como análisis de big data en entornos de prueba."
  },
  {
    "id": 631,
    "question": "Una empresa ejecuta instancias de Amazon EC2 en un laboratorio de investigación durante 3 horas cada semana y no pueden interrumpirse. ¿Cuál es la opción de compra de instancias MÁS rentable para estos requisitos?",
    "options": [
      "Compute Savings Plan",
      "Instancias Bajo Demanda (On-Demand)",
      "Instancias Reservadas Convertibles",
      "Instancias Spot"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Un Compute Savings Plan permite obtener descuentos sobre un uso predecible y constante sin riesgo de interrupción."
  },
  {
    "id": 632,
    "question": "Un nuevo usuario de AWS necesita interactuar con AWS Support mediante llamadas a la API. ¿Qué plan de AWS Support cumplirá este requisito de la manera MÁS rentable?",
    "options": [
      "AWS Basic Support",
      "AWS Developer Support",
      "AWS Business Support",
      "AWS Enterprise Support"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Entre los planes de soporte de pago, AWS Developer Support es el nivel de menor costo."
  },
  {
    "id": 633,
    "question": "Una empresa migró a la nube de AWS y ahora paga por los servicios según sus necesidades. ¿De qué ventaja de la computación en la nube se está beneficiando?",
    "options": [
      "Dejar de gastar dinero en operar y mantener centros de datos",
      "Aumentar la velocidad y la agilidad",
      "Expandirse globalmente en minutos",
      "Cambiar gastos fijos por gastos variables"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Pagar solo por los recursos consumidos según se necesiten representa cambiar gastos fijos de capital por gastos variables."
  },
  {
    "id": 634,
    "question": "Una empresa ejecutará una carga de trabajo de cómputo predecible y crítica en instancias de Amazon EC2 durante los próximos 3 años y desea optimizar costos. ¿Qué solución cumplirá estos requisitos?",
    "options": [
      "Instancias Spot",
      "Hosts Dedicados",
      "Savings Plans",
      "Instancias Bajo Demanda (On-Demand)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Savings Plans ofrece grandes descuentos (hasta 72%) a cambio de un compromiso de uso constante durante 1 o 3 años para cargas críticas y predecibles."
  },
  {
    "id": 635,
    "question": "Una empresa desea estimar el costo de su solución de arquitectura en AWS antes de la migración. ¿Qué servicio o característica de AWS cumple con este requisito?",
    "options": [
      "Amazon Detective",
      "AWS Budgets",
      "AWS Resource Explorer",
      "AWS Pricing Calculator"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Pricing Calculator es la herramienta gratuita diseñada para modelar y estimar los costos de arquitecturas en AWS antes de migrar."
  },
  {
    "id": 636,
    "question": "Una empresa desea administrar de forma centralizada el acceso de sus empleados a múltiples cuentas de AWS. ¿Qué servicio o característica de AWS debe usar?",
    "options": [
      "AWS Identity and Access Management Access Analyzer",
      "AWS Secrets Manager",
      "AWS IAM Identity Center",
      "AWS Security Token Service (AWS STS)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS IAM Identity Center (sucesor de AWS SSO) centraliza la gestión de acceso de la fuerza laboral a múltiples cuentas y aplicaciones de AWS."
  },
  {
    "id": 637,
    "question": "Una universidad recibe una subvención para investigar usando servicios de AWS y decide establecer una asignación mensual para que el dinero dure todo el año escolar. ¿Qué servicio o característica de AWS notificará al equipo si el gasto supera el monto planificado?",
    "options": [
      "AWS Budgets",
      "Cost Explorer",
      "Etiquetas de asignación de costos",
      "Categorías de costos"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Budgets permite definir presupuestos mensuales y enviar alertas automáticas cuando el gasto real o proyectado supera el umbral establecido."
  },
  {
    "id": 638,
    "question": "Una empresa migró su carga de trabajo a la nube de AWS y desea optimizar los recursos existentes de Amazon EC2. ¿Qué servicios o herramientas de AWS brindan esta funcionalidad? (Seleccione dos).",
    "options": [
      "AWS Elastic Beanstalk",
      "AWS Cost Explorer",
      "Amazon Detective",
      "AWS Compute Optimizer",
      "AWS Billing Conductor"
    ],
    "correct": [
      1,
      3
    ],
    "multiple": true,
    "explanation": "AWS Cost Explorer y AWS Compute Optimizer analizan la utilización histórica y proporcionan recomendaciones de ajuste de tamaño para optimizar instancias EC2."
  },
  {
    "id": 639,
    "question": "Una empresa con múltiples cuentas y equipos desea configurar un nuevo entorno de AWS de múltiples cuentas. ¿Qué servicio de AWS admite este requisito?",
    "options": [
      "AWS CloudFormation",
      "AWS Control Tower",
      "AWS Config",
      "Amazon Virtual Private Cloud (Amazon VPC)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Control Tower automatiza la configuración y gobernanza de un entorno multi-cuenta seguro (landing zone) siguiendo las prácticas recomendadas de AWS."
  },
  {
    "id": 640,
    "question": "Una empresa necesita acceso a comprobaciones y recomendaciones para seguir las prácticas recomendadas de AWS en optimización de costos, seguridad, tolerancia a fallos, rendimiento y cuotas de servicio. ¿Qué combinación de servicio y plan de soporte cumple con estos requisitos?",
    "options": [
      "AWS Trusted Advisor con AWS Developer Support",
      "AWS Health Dashboard con AWS Enterprise Support",
      "AWS Trusted Advisor con AWS Business Support",
      "AWS Health Dashboard con AWS Enterprise On-Ramp Support"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Trusted Advisor proporciona las comprobaciones en las cinco categorías y requiere AWS Business Support (o superior) para acceder al conjunto completo."
  },
  {
    "id": 641,
    "question": "¿Qué servicio de AWS ayuda a los usuarios a planificar y rastrear los datos de migración de su inventario de servidores y aplicaciones hacia AWS?",
    "options": [
      "Amazon CloudWatch",
      "AWS DataSync",
      "AWS Migration Hub",
      "AWS Application Migration Service"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Migration Hub proporciona una ubicación centralizada para planificar y hacer seguimiento del progreso de las migraciones de servidores y aplicaciones hacia AWS."
  },
  {
    "id": 642,
    "question": "¿Qué equipo u oferta de AWS ayuda a los usuarios a acelerar la adopción de la nube mediante compromisos de pago en cualquiera de varias áreas de práctica especializadas?",
    "options": [
      "AWS Enterprise Support",
      "Arquitectos de soluciones de AWS",
      "AWS Professional Services",
      "Gerentes de cuenta de AWS"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Professional Services es una organización global de expertos que ofrece consultoría y proyectos de pago para acelerar la adopción de la nube."
  },
  {
    "id": 643,
    "question": "Una empresa necesita comprar instancias de Amazon EC2 para respaldar una aplicación que se ejecutará continuamente durante más de 1 año. ¿Qué opción de compra de EC2 cumple estos requisitos de manera MÁS rentable?",
    "options": [
      "Instancias Dedicadas",
      "Instancias Spot",
      "Instancias Reservadas",
      "Instancias Bajo Demanda (On-Demand)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las Instancias Reservadas ofrecen grandes descuentos frente a On-Demand para cargas de trabajo continuas y predecibles de 1 a 3 años."
  },
  {
    "id": 644,
    "question": "¿Qué lenguajes de programación admite actualmente AWS Cloud Development Kit (AWS CDK)? (Seleccione dos).",
    "options": [
      "Python",
      "Swift",
      "TypeScript",
      "Ruby",
      "PHP"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "AWS CDK admite oficialmente lenguajes como TypeScript, JavaScript, Python, Java, C#/.NET y Go."
  },
  {
    "id": 645,
    "question": "¿Qué servicio o característica de AWS brinda a los usuarios la capacidad de aprovisionar infraestructura de AWS mediante programación?",
    "options": [
      "AWS Cloud Development Kit (AWS CDK)",
      "Amazon CodeGuru",
      "AWS Config",
      "AWS CodeCommit"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS CDK permite definir y aprovisionar infraestructura en la nube mediante lenguajes de programación familiares, sintetizándola en plantillas de CloudFormation."
  },
  {
    "id": 646,
    "question": "¿Qué servicio o característica de AWS permite a una empresa tener su propia sección lógicamente aislada de la nube de AWS?",
    "options": [
      "AWS VPN",
      "Zonas de Disponibilidad",
      "Amazon Virtual Private Cloud (Amazon VPC)",
      "Regiones de AWS"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon VPC permite aprovisionar una sección lógicamente aislada de la nube de AWS donde se lanzan recursos en una red virtual definida por el cliente."
  },
  {
    "id": 647,
    "question": "¿Cuáles de las siguientes acciones se controlan con AWS Identity and Access Management (IAM)? (Seleccione dos).",
    "options": [
      "Controlar el acceso a las API de los servicios de AWS y a otros recursos específicos.",
      "Proporcionar detección inteligente de amenazas y monitoreo continuo.",
      "Proteger el entorno de AWS mediante autenticación multifactor (MFA).",
      "Otorgar acceso a los usuarios a los centros de datos de AWS.",
      "Proporcionar protección de firewall para aplicaciones contra ataques web comunes."
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "AWS IAM permite controlar el acceso granular a las API y recursos de AWS mediante políticas y reforzar la seguridad con MFA."
  },
  {
    "id": 648,
    "question": "¿Por qué se utilizan las plantillas de AWS CloudFormation?",
    "options": [
      "Para reducir el tiempo de aprovisionamiento mediante la automatización.",
      "Para transferir infraestructura existente a otra empresa.",
      "Para reutilizar infraestructura local en la nube de AWS.",
      "Para implementar una gran infraestructura sin implicaciones de costos."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las plantillas de AWS CloudFormation automatizan el aprovisionamiento de recursos de forma repetible y consistente, reduciendo el tiempo y los errores manuales."
  },
  {
    "id": 649,
    "question": "Una empresa utiliza AWS Identity and Access Management (IAM). ¿Quién puede administrar las claves de acceso del usuario raíz (root) de la cuenta de AWS?",
    "options": [
      "Usuarios de IAM en la misma cuenta a los que se les haya otorgado permiso",
      "Roles de IAM en cualquier cuenta a los que se les haya otorgado permiso",
      "Usuarios y roles de IAM a los que se les haya otorgado permiso",
      "El propietario de la cuenta de AWS"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Solo el propietario de la cuenta (iniciando sesión como usuario raíz) puede administrar las claves de acceso del usuario raíz de AWS."
  },
  {
    "id": 650,
    "question": "¿Qué grupo comparte la responsabilidad con AWS por la seguridad y el cumplimiento de las cuentas y recursos de AWS?",
    "options": [
      "Proveedores externos",
      "Clientes",
      "Socios revendedores",
      "Proveedores de Internet"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Según el modelo de responsabilidad compartida de AWS, la seguridad y el cumplimiento son una responsabilidad compartida entre AWS y sus clientes."
  },
  {
    "id": 651,
    "question": "Una empresa necesita un historial de eventos de los recursos de AWS que ha creado. ¿Qué servicio de AWS proporcionará esta información?",
    "options": [
      "Amazon CloudWatch",
      "AWS CloudTrail",
      "Amazon Aurora",
      "Amazon EventBridge"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra el historial de eventos y llamadas a la API, mostrando qué recursos se crearon, modificaron o eliminaron."
  },
  {
    "id": 652,
    "question": "Una empresa desea ejecutar bases de datos relacionales en la nube de AWS utilizando un servicio administrado que instale la base de datos y ejecute actualizaciones de software periódicas. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon S3",
      "Amazon RDS",
      "Amazon Elastic Block Store (Amazon EBS)",
      "Amazon DynamoDB"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon RDS es un servicio administrado de bases de datos relacionales que automatiza la instalación, aplicación de parches, copias de seguridad y actualizaciones."
  },
  {
    "id": 653,
    "question": "¿Qué servicio de AWS proporciona una base de datos de grafos totalmente administrada para conjuntos de datos altamente conectados?",
    "options": [
      "Amazon DynamoDB",
      "Amazon RDS",
      "Amazon Neptune",
      "Amazon Aurora"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Neptune es un servicio de base de datos de grafos totalmente administrado diseñado para almacenar y consultar relaciones complejas."
  },
  {
    "id": 654,
    "question": "El entorno en la nube de una empresa incluye instancias de Amazon EC2 y Application Load Balancers. La empresa desea mejorar la protección contra ataques DDoS y tener visibilidad en tiempo real de cualquier ataque DDoS. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Shield Standard",
      "AWS Firewall Manager",
      "AWS Shield Advanced",
      "Amazon GuardDuty"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Shield Advanced proporciona protección DDoS mejorada, visibilidad casi en tiempo real de los ataques y protección contra costos por picos de DDoS."
  },
  {
    "id": 655,
    "question": "Una empresa desea actualizar su aplicación de procesamiento de datos en línea implementando servicios basados en contenedores que se ejecutan durante 4 horas seguidas, sin aprovisionar ni administrar instancias de servidor. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Lambda",
      "AWS Fargate",
      "Amazon EC2",
      "AWS Elastic Beanstalk"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Fargate ejecuta contenedores sin servidor y sin el límite de 15 minutos de AWS Lambda, eliminando la necesidad de administrar instancias EC2."
  },
  {
    "id": 656,
    "question": "¿Qué servicio de AWS permite a los usuarios crear copias de recursos en diferentes Regiones de AWS?",
    "options": [
      "Amazon ElastiCache",
      "AWS CloudFormation",
      "AWS CloudTrail",
      "AWS Systems Manager"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS CloudFormation permite desplegar la misma plantilla de infraestructura en múltiples Regiones de AWS para replicar entornos de forma consistente."
  },
  {
    "id": 657,
    "question": "¿Qué tarea es responsabilidad de AWS según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Aplicar parches al sistema operativo invitado en instancias de Amazon EC2.",
      "Proporcionar monitoreo de sistemas de gestión de información de recursos humanos (HRIM).",
      "Realizar copias de seguridad automatizadas de instancias de Amazon RDS.",
      "Optimizar los costos de ejecución de los servicios de AWS."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "En servicios administrados como Amazon RDS, AWS se encarga de ejecutar las copias de seguridad automatizadas y el mantenimiento de la infraestructura."
  },
  {
    "id": 658,
    "question": "Un usuario necesita realizar una copia de seguridad única de un volumen de Amazon Elastic Block Store (Amazon EBS) adjunto a una instancia de Amazon EC2. ¿Cuál es la forma MÁS eficiente operativamente?",
    "options": [
      "Adjuntar otro volumen EBS a la instancia EC2 y copiar el contenido.",
      "Copiar el volumen EBS a un servidor fuera de AWS conectado con AWS Direct Connect.",
      "Crear una instantánea (snapshot) de EBS del volumen.",
      "Crear un script personalizado para copiar el contenido del archivo EBS a Amazon S3."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Crear una instantánea (snapshot) de EBS es una copia incremental nativa almacenada en Amazon S3 con mínima sobrecarga operativa."
  },
  {
    "id": 659,
    "question": "Un desarrollador sin experiencia en la nube de AWS desea utilizar tecnología de AWS para crear una aplicación web. ¿Qué servicio de AWS debe usar para comenzar?",
    "options": [
      "Amazon SageMaker",
      "AWS Lambda",
      "Amazon Lightsail",
      "Amazon Elastic Container Service (Amazon ECS)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Lightsail ofrece servidores privados virtuales preconfigurados con precios mensuales predecibles, ideal para principiantes en AWS."
  },
  {
    "id": 660,
    "question": "Una empresa desea administrar el acceso y los permisos para sus aplicaciones SaaS de terceros y usar un portal donde los usuarios finales puedan acceder a las cuentas y aplicaciones de AWS asignadas. ¿Qué servicio de AWS debe usar?",
    "options": [
      "Amazon Cognito",
      "AWS IAM Identity Center (AWS Single Sign-On)",
      "AWS Identity and Access Management (IAM)",
      "AWS Directory Service for Microsoft Active Directory"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS IAM Identity Center ofrece un portal unificado de inicio de sesión único (SSO) para acceder a cuentas de AWS y aplicaciones SaaS de terceros."
  },
  {
    "id": 661,
    "question": "¿Qué servicio de AWS está diseñado para usuarios que ejecutan cargas de trabajo que incluyen una base de datos NoSQL?",
    "options": [
      "Amazon RDS",
      "Amazon S3",
      "Amazon Redshift",
      "Amazon DynamoDB"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon DynamoDB es el servicio de base de datos NoSQL clave-valor y de documentos totalmente administrado de AWS."
  },
  {
    "id": 662,
    "question": "Una empresa tiene un sitio web en AWS y desea entregarlo a una audiencia mundial con tiempos de respuesta de baja latencia para usuarios globales. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS CloudFormation",
      "Amazon CloudFront",
      "Amazon ElastiCache",
      "Amazon DynamoDB"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon CloudFront es una red de entrega de contenido (CDN) que almacena contenido en caché en ubicaciones de borde globales para reducir la latencia."
  },
  {
    "id": 663,
    "question": "Una empresa desea agregar un chatbot conversacional a su sitio web. ¿Qué servicio de AWS puede usar para cumplir este requisito?",
    "options": [
      "Amazon Textract",
      "Amazon Lex",
      "AWS Glue",
      "Amazon Rekognition"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Lex permite crear interfaces conversacionales (chatbots) mediante voz y texto utilizando reconocimiento de voz y comprensión del lenguaje natural."
  },
  {
    "id": 664,
    "question": "¿Qué servicio o característica de AWS se puede utilizar para monitorear posibles picos de escritura en disco en un sistema que se ejecuta en Amazon EC2?",
    "options": [
      "AWS CloudTrail",
      "AWS Health Dashboard",
      "AWS Trusted Advisor",
      "Amazon CloudWatch"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon CloudWatch recopila métricas de rendimiento de EC2, incluidas operaciones de lectura/escritura en disco, y permite configurar alarmas ante picos."
  },
  {
    "id": 665,
    "question": "Una empresa tiene aplicaciones que controlan equipos de fábrica locales. ¿Qué servicio de AWS debe usar para ejecutar estas aplicaciones con la MENOR latencia?",
    "options": [
      "AWS Outposts",
      "Amazon EC2",
      "AWS Lambda",
      "AWS Fargate"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Outposts instala infraestructura nativa de AWS directamente en las instalaciones locales, ofreciendo la menor latencia para controlar equipos en sitio."
  },
  {
    "id": 666,
    "question": "¿Qué perspectiva del AWS Cloud Adoption Framework (AWS CAF) se enfoca en organizar un inventario de productos de datos en un catálogo de datos?",
    "options": [
      "Operaciones",
      "Gobernanza",
      "Negocio",
      "Plataforma"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La perspectiva de Gobernanza de AWS CAF abarca la gobernanza de datos, incluida la organización de productos de datos en un catálogo de datos."
  },
  {
    "id": 667,
    "question": "Una empresa ejecuta su carga de trabajo de producción en la nube de AWS y necesita elegir uno de los planes de AWS Support. ¿Cuál de los planes cumple con estos requisitos al MENOR costo?",
    "options": [
      "Developer",
      "Enterprise On-Ramp",
      "Enterprise",
      "Business"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Entre las opciones listadas, AWS Developer Support es el plan de soporte de pago de menor costo."
  },
  {
    "id": 668,
    "question": "¿Cuál es el caso de uso principal de Amazon GuardDuty?",
    "options": [
      "Prevención de ataques DDoS",
      "Protección contra ataques de inyección SQL",
      "Monitoreo automático de amenazas en cargas de trabajo de AWS",
      "Aprovisionamiento automático de recursos de AWS"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon GuardDuty proporciona detección inteligente y monitoreo continuo de amenazas para cuentas, cargas de trabajo y datos en AWS."
  },
  {
    "id": 669,
    "question": "¿Qué componente de VPC puede usar una empresa para configurar un firewall virtual a nivel de instancia de Amazon EC2?",
    "options": [
      "ACL de red (Network ACL)",
      "Grupo de seguridad (Security group)",
      "Tabla de rutas (Route table)",
      "NAT gateway"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Los grupos de seguridad funcionan como firewalls virtuales con estado que controlan el tráfico entrante y saliente a nivel de instancia EC2."
  },
  {
    "id": 670,
    "question": "Un desarrollador necesita interactuar con AWS utilizando la AWS CLI. ¿Qué característica de seguridad o servicio de AWS debe aprovisionarse en la cuenta del desarrollador para cumplir este requisito?",
    "options": [
      "Nombre de usuario y contraseña",
      "AWS Systems Manager",
      "Acceso con contraseña raíz (root)",
      "Clave de acceso de AWS (AWS access key)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Para autenticarse de forma programática mediante la AWS CLI se requiere una clave de acceso de AWS (Access Key ID y Secret Access Key)."
  },
  {
    "id": 671,
    "question": "Una empresa de entrega de alimentos necesita bloquear el acceso a su sitio web a usuarios de ciertos países. ¿Qué servicio de AWS debe utilizar?",
    "options": [
      "AWS WAF",
      "AWS Control Tower",
      "Amazon Fraud Detector",
      "Amazon Pinpoint"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS WAF permite configurar reglas de coincidencia geográfica para bloquear solicitudes HTTP/HTTPS provenientes de países específicos."
  },
  {
    "id": 672,
    "question": "Una empresa necesita usar Amazon S3 para almacenar archivos de audio de 5 megabytes cada uno. Rara vez accederá a ellos, pero debe poder recuperarlos de inmediato. ¿Qué clase de almacenamiento de S3 cumplirá estos requisitos de manera MÁS rentable?",
    "options": [
      "S3 Standard",
      "S3 Standard-Infrequent Access (S3 Standard-IA)",
      "S3 Glacier Flexible Retrieval",
      "S3 Glacier Deep Archive"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "S3 Standard-IA ofrece un menor costo de almacenamiento que S3 Standard para datos de acceso poco frecuente que requieren recuperación inmediata."
  },
  {
    "id": 673,
    "question": "Una empresa desea configurar una conexión de red segura desde sus instalaciones locales hacia la nube de AWS en el plazo de 1 semana. ¿Qué solución cumplirá estos requisitos?",
    "options": [
      "AWS Direct Connect",
      "Amazon VPC",
      "AWS Site-to-Site VPN",
      "Ubicación de borde (Edge location)"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Site-to-Site VPN se puede configurar rápidamente sobre Internet con cifrado IPsec en cuestión de horas o días, a diferencia de Direct Connect que toma semanas o meses."
  },
  {
    "id": 674,
    "question": "¿Qué es responsabilidad del cliente según el modelo de responsabilidad compartida de AWS al usar AWS Lambda?",
    "options": [
      "Mantenimiento del hardware subyacente de Lambda.",
      "Mantenimiento de la infraestructura de red de Lambda.",
      "El código y las bibliotecas que se ejecutan en las funciones de Lambda.",
      "El software del servidor de Lambda."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "En AWS Lambda, el cliente es responsable del código de sus funciones, las bibliotecas que incluye y los permisos de IAM asociados."
  },
  {
    "id": 675,
    "question": "¿Qué tareas son responsabilidad de AWS según el modelo de responsabilidad compartida de AWS? (Seleccione dos).",
    "options": [
      "Configurar AWS Identity and Access Management (IAM).",
      "Configurar grupos de seguridad en instancias de Amazon EC2.",
      "Asegurar el acceso a las instalaciones físicas de AWS.",
      "Aplicar parches a las aplicaciones que se ejecutan en instancias de Amazon EC2.",
      "Realizar la aplicación de parches y el mantenimiento de la infraestructura."
    ],
    "correct": [
      2,
      4
    ],
    "multiple": true,
    "explanation": "AWS es responsable de la seguridad física de sus centros de datos y del mantenimiento y aplicación de parches de la infraestructura subyacente."
  },
  {
    "id": 676,
    "question": "El oficial de cumplimiento de una empresa desea revisar los informes de Service Organization Control (SOC) de AWS. ¿Qué servicio o característica de AWS debe usar?",
    "options": [
      "AWS Artifact",
      "AWS Concierge Support",
      "AWS Support",
      "AWS Trusted Advisor"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Artifact proporciona acceso bajo demanda a los informes de cumplimiento de AWS, incluidos los informes SOC, PCI e ISO."
  },
  {
    "id": 677,
    "question": "Una empresa tiene el requisito de cumplimiento de registrar y evaluar los cambios de configuración, así como realizar acciones de corrección en los recursos de AWS. ¿Qué servicio de AWS debe usar?",
    "options": [
      "AWS Config",
      "AWS Secrets Manager",
      "AWS CloudTrail",
      "AWS Trusted Advisor"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Config registra continuamente las configuraciones de los recursos, evalúa el cumplimiento frente a reglas y puede ejecutar acciones de corrección automáticas."
  },
  {
    "id": 678,
    "question": "Una empresa planea realizar una migración única de un gran conjunto de datos con millones de archivos desde su centro de datos local hacia la nube de AWS. ¿Qué servicio de AWS debe usar?",
    "options": [
      "AWS Database Migration Service (AWS DMS)",
      "AWS DataSync",
      "AWS Migration Hub",
      "AWS Application Migration Service"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS DataSync acelera y automatiza la transferencia segura de grandes volúmenes de archivos entre almacenamiento local y servicios de almacenamiento de AWS."
  },
  {
    "id": 679,
    "question": "¿Qué servicios o características de red de AWS permiten la notación de bloques CIDR al proporcionar un rango de direcciones IP? (Seleccione dos).",
    "options": [
      "Grupos de seguridad (Security groups)",
      "Amazon Machine Image (AMI)",
      "Lista de control de acceso a la red (Network ACL)",
      "AWS Budgets",
      "Amazon Elastic Block Store (Amazon EBS)"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "Tanto los grupos de seguridad como las Network ACLs utilizan notación CIDR para especificar rangos de direcciones IP en sus reglas de tráfico."
  },
  {
    "id": 680,
    "question": "Una empresa desea desarrollar una aplicación de accesibilidad que convierta texto en voz audible. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon MQ",
      "Amazon Polly",
      "Amazon Neptune",
      "Amazon Timestream"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Polly es un servicio de texto a voz (TTS) que convierte texto en habla realista en múltiples idiomas."
  },
  {
    "id": 681,
    "question": "Una empresa necesita configurar conectividad de red dedicada entre su centro de datos local y la nube de AWS sin utilizar el Internet público. ¿Qué servicio o característica de AWS cumple con estos requisitos?",
    "options": [
      "AWS Transit Gateway",
      "AWS VPN",
      "Amazon CloudFront",
      "AWS Direct Connect"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Direct Connect proporciona una conexión de red física privada y dedicada entre el centro de datos local y AWS sin pasar por Internet público."
  },
  {
    "id": 682,
    "question": "Una empresa necesita usar paneles y gráficos para analizar información de los datos empresariales. ¿Qué servicio de AWS proporcionará los paneles y gráficos?",
    "options": [
      "Amazon Macie",
      "Amazon Aurora",
      "Amazon QuickSight",
      "AWS CloudTrail"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon QuickSight es un servicio de inteligencia empresarial (BI) sin servidor para crear paneles y visualizaciones interactivas."
  },
  {
    "id": 683,
    "question": "Una empresa desea migrar su infraestructura local a la nube de AWS. ¿Qué ventaja de la computación en la nube ayudará a la empresa a reducir los costos iniciales?",
    "options": [
      "Expandirse globalmente en minutos",
      "Aumentar la velocidad y la agilidad",
      "Beneficiarse de economías de escala masivas",
      "Cambiar gastos fijos por gastos variables"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Cambiar gastos fijos (CapEx) por gastos variables (OpEx) elimina la necesidad de grandes inversiones iniciales en hardware y centros de datos."
  },
  {
    "id": 684,
    "question": "Una empresa diseña cargas de trabajo en la nube de AWS y desea que realicen su función prevista de manera correcta y consistente durante todo su ciclo de vida. ¿Qué pilar del AWS Well-Architected Framework representa este objetivo?",
    "options": [
      "Excelencia operativa",
      "Seguridad",
      "Fiabilidad",
      "Eficiencia del rendimiento"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El pilar de Fiabilidad abarca la capacidad de una carga de trabajo para realizar su función prevista de manera correcta y consistente cuando se espera."
  },
  {
    "id": 685,
    "question": "¿Qué servicio de AWS se utiliza para proporcionar temporalmente credenciales de seguridad federadas para acceder a recursos de AWS?",
    "options": [
      "Amazon GuardDuty",
      "AWS Security Token Service (AWS STS)",
      "AWS Secrets Manager",
      "AWS Certificate Manager"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS STS emite credenciales de seguridad temporales y con privilegios limitados para usuarios federados o roles de IAM."
  },
  {
    "id": 686,
    "question": "¿Cuál es un beneficio de usar un balanceador de carga de Elastic Load Balancing (ELB) con aplicaciones que se ejecutan en la nube de AWS?",
    "options": [
      "Un ELB escalará automáticamente los recursos para satisfacer las necesidades de capacidad.",
      "Un ELB puede equilibrar el tráfico entre múltiples recursos de cómputo.",
      "Un ELB puede abarcar múltiples Regiones de AWS.",
      "Un ELB puede equilibrar el tráfico entre múltiples Internet gateways."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Elastic Load Balancing distribuye automáticamente el tráfico entrante entre múltiples destinos de cómputo saludables (como instancias EC2 o contenedores)."
  },
  {
    "id": 687,
    "question": "Una empresa necesita convertir archivos de video y audio a un formato que se pueda reproducir en teléfonos inteligentes. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon Comprehend",
      "Amazon Rekognition",
      "Amazon Elastic Transcoder",
      "Amazon Polly"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon Elastic Transcoder es un servicio de transcodificación multimedia en la nube que convierte audio y video a formatos compatibles con teléfonos inteligentes, tabletas y navegadores."
  },
  {
    "id": 688,
    "question": "Una empresa desea almacenar de forma segura credenciales de bases de datos de Amazon RDS y rotar automáticamente las contraseñas de usuario periódicamente. ¿Qué servicio o capacidad de AWS cumple con estos requisitos?",
    "options": [
      "Amazon S3",
      "AWS Systems Manager Parameter Store",
      "AWS Secrets Manager",
      "AWS CloudTrail"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Secrets Manager almacena de forma cifrada las credenciales de RDS y ofrece rotación automática integrada de contraseñas."
  },
  {
    "id": 689,
    "question": "Una empresa necesita tener la capacidad de configurar infraestructura para nuevas aplicaciones en minutos. ¿Qué ventaja de la computación en la nube le ayudará a cumplir este requisito?",
    "options": [
      "Cambiar gastos fijos por gastos variables",
      "Expandirse globalmente en minutos",
      "Aumentar la velocidad y la agilidad",
      "Dejar de adivinar la capacidad"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Aumentar la velocidad y la agilidad permite aprovisionar nuevos recursos de TI en minutos en lugar de semanas, acelerando el desarrollo."
  },
  {
    "id": 690,
    "question": "Una empresa necesita un sistema de archivos NFS administrado que pueda utilizar con sus recursos de cómputo de AWS. ¿Qué servicio o característica de AWS cumple con estos requisitos?",
    "options": [
      "Amazon Elastic Block Store (Amazon EBS)",
      "AWS Storage Gateway Tape Gateway",
      "Amazon S3 Glacier Flexible Retrieval",
      "Amazon Elastic File System (Amazon EFS)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon EFS proporciona un sistema de archivos NFS elástico y totalmente administrado que puede montarse simultáneamente en múltiples instancias EC2."
  },
  {
    "id": 691,
    "question": "Una empresa planea migrar a la nube de AWS y desea recopilar información sobre su centro de datos local. ¿Qué servicio de AWS debe usar?",
    "options": [
      "AWS Application Discovery Service",
      "AWS DataSync",
      "AWS Storage Gateway",
      "AWS Database Migration Service (AWS DMS)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Application Discovery Service recopila datos de configuración, rendimiento y dependencias de servidores locales para planificar la migración a AWS."
  },
  {
    "id": 692,
    "question": "¿Qué tareas son responsabilidad del cliente según el modelo de responsabilidad compartida de AWS? (Seleccione dos).",
    "options": [
      "Asegurar la capa de virtualización.",
      "Cifrar los datos y mantener la integridad de los datos.",
      "Aplicar parches al sistema operativo de Amazon RDS.",
      "Mantener los controles de gestión de identidades y accesos (IAM).",
      "Asegurar las Zonas de Disponibilidad."
    ],
    "correct": [
      1,
      3
    ],
    "multiple": true,
    "explanation": "El cliente es responsable de la seguridad 'en' la nube, incluido el cifrado e integridad de sus datos y la gestión de controles de IAM."
  },
  {
    "id": 693,
    "question": "Una empresa minorista en línea desea migrar su carga de trabajo local a AWS y necesita manejar automáticamente un aumento estacional de la carga de trabajo de manera rentable. ¿Qué características de la nube de AWS le ayudarán? (Seleccione dos).",
    "options": [
      "Implementación de cargas de trabajo entre Regiones",
      "Precios de pago por uso (Pay-as-you-go)",
      "Capacidades de auditoría integradas de AWS CloudTrail",
      "Políticas de Auto Scaling",
      "Registro centralizado"
    ],
    "correct": [
      1,
      3
    ],
    "multiple": true,
    "explanation": "Las políticas de Auto Scaling escalan los recursos automáticamente en picos estacionales y el modelo de pago por uso evita pagar por capacidad ociosa."
  },
  {
    "id": 694,
    "question": "Un desarrollador necesita utilizar una plantilla estandarizada para crear copias de la arquitectura de AWS de una empresa para los entornos de desarrollo, prueba y producción. ¿Qué servicio de AWS debe usar?",
    "options": [
      "AWS Cloud Map",
      "AWS CloudFormation",
      "Amazon CloudFront",
      "AWS CloudTrail"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS CloudFormation permite usar plantillas estandarizadas (YAML o JSON) para desplegar copias idénticas de una arquitectura en múltiples entornos."
  },
  {
    "id": 695,
    "question": "¿Qué servicio de AWS puede crear una conexión de red privada desde las instalaciones locales hacia la nube de AWS?",
    "options": [
      "AWS Config",
      "Virtual Private Cloud (Amazon VPC)",
      "AWS Direct Connect",
      "Amazon Route 53"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Direct Connect establece una conexión de red física privada y dedicada entre las instalaciones locales y la nube de AWS."
  },
  {
    "id": 696,
    "question": "Según el modelo de responsabilidad compartida de AWS, ¿cuál de las siguientes es responsabilidad del cliente?",
    "options": [
      "Destruir los discos duros antes de que salgan de un centro de datos.",
      "Evitar que los clientes capturen paquetes o recopilen tráfico a nivel de hipervisor.",
      "Aplicar al sistema operativo invitado los últimos parches de seguridad.",
      "Mantener los sistemas de seguridad que brindan monitoreo físico de los centros de datos."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El cliente es responsable de aplicar parches de seguridad al sistema operativo invitado de sus instancias EC2, mientras que AWS protege la infraestructura física y el hipervisor."
  },
  {
    "id": 697,
    "question": "¿Qué servicio de AWS utiliza la conversión de voz a texto para ayudar a los usuarios a crear notas de reuniones?",
    "options": [
      "Amazon Polly",
      "Amazon Textract",
      "Amazon Rekognition",
      "Amazon Transcribe"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon Transcribe convierte automáticamente el habla en texto mediante aprendizaje automático, ideal para transcribir y crear notas de reuniones."
  },
  {
    "id": 698,
    "question": "¿Qué servicio o herramienta de AWS proporciona a los usuarios una interfaz gráfica que pueden usar para administrar los servicios de AWS?",
    "options": [
      "AWS Copilot",
      "AWS CLI",
      "AWS Management Console",
      "Kits de desarrollo de software (SDK) de AWS"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Management Console es la interfaz gráfica web que permite administrar y configurar los servicios de AWS de forma visual."
  },
  {
    "id": 699,
    "question": "Una empresa tiene una carga de trabajo que se ejecutará continuamente durante 1 año y no puede tolerar interrupciones del servicio. ¿Qué opción de compra de Amazon EC2 será la MÁS rentable?",
    "options": [
      "Instancias Reservadas con pago total por adelantado (All Upfront)",
      "Instancias Reservadas con pago parcial por adelantado (Partial Upfront)",
      "Instancias Dedicadas",
      "Instancias Bajo Demanda (On-Demand)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las Instancias Reservadas All Upfront ofrecen el mayor descuento disponible para un compromiso de 1 año en cargas continuas sin interrupciones."
  },
  {
    "id": 700,
    "question": "Una empresa migró sus sistemas a la nube de AWS, ajustó su tamaño y una revisión de seguridad no reveló problemas. Debe asegurarse de que futuros cambios y crecimiento no comprometan esta infraestructura optimizada. ¿Qué servicio de AWS debe usar para informar sobre la optimización y seguridad continuas?",
    "options": [
      "AWS Trusted Advisor",
      "AWS Health Dashboard",
      "Amazon Connect",
      "AWS Systems Manager"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Trusted Advisor inspecciona continuamente el entorno de AWS y ofrece recomendaciones en tiempo real sobre optimización de costos, seguridad, rendimiento y tolerancia a fallos."
  },
  {
    "id": 701,
    "question": "¿Qué servicio de AWS se integra con otros servicios de AWS para proporcionar la capacidad de cifrar datos en reposo?",
    "options": [
      "AWS Key Management Service (AWS KMS)",
      "AWS Certificate Manager (ACM)",
      "AWS Identity and Access Management (IAM)",
      "AWS Security Hub"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS KMS crea y controla las claves criptográficas y se integra de forma nativa con la mayoría de los servicios de AWS para cifrar datos en reposo."
  },
  {
    "id": 702,
    "question": "Una empresa desea realizar un seguimiento del costo y uso mensual de todas las instancias de Amazon EC2 en un entorno específico de AWS. ¿Qué servicio o herramienta de AWS cumple con estos requisitos?",
    "options": [
      "AWS Cost Anomaly Detection",
      "AWS Budgets",
      "AWS Compute Optimizer",
      "AWS Trusted Advisor"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Budgets permite crear presupuestos personalizados filtrados por servicio (como EC2) o entorno para rastrear costos y uso mensuales y recibir alertas."
  },
  {
    "id": 703,
    "question": "Una empresa desea la capacidad de adquirir recursos automáticamente según sea necesario y liberarlos cuando ya no sean necesarios. ¿Qué concepto de la nube describe esta funcionalidad?",
    "options": [
      "Disponibilidad",
      "Elasticidad",
      "Durabilidad",
      "Fiabilidad"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La elasticidad es la capacidad de aprovisionar y liberar recursos de forma dinámica según la demanda real."
  },
  {
    "id": 704,
    "question": "Una empresa desea una opción rentable para ejecutar sus aplicaciones en una instancia de Amazon EC2 durante períodos cortos y las aplicaciones pueden interrumpirse. ¿Qué tipo de instancia EC2 cumple con estos requisitos?",
    "options": [
      "Instancias Spot",
      "Instancias Bajo Demanda (On-Demand)",
      "Instancias Reservadas",
      "Instancias Dedicadas"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las instancias Spot ofrecen el mayor ahorro (hasta 90%) para cargas de trabajo cortas y tolerantes a interrupciones."
  },
  {
    "id": 705,
    "question": "Una empresa tiene un plan AWS Business Support y necesita obtener acceso al equipo de respuesta ante DDoS de AWS (DRT) para ayudar a mitigar eventos DDoS. ¿Qué servicio o recurso de AWS debe utilizar?",
    "options": [
      "AWS Shield Standard",
      "AWS Enterprise Support",
      "AWS WAF",
      "AWS Shield Advanced"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Shield Advanced proporciona acceso 24/7 al AWS Shield Response Team / DDoS Response Team (DRT) para mitigar ataques DDoS."
  },
  {
    "id": 706,
    "question": "¿Qué servicio o herramienta de AWS proporciona una visualización de los patrones históricos de gasto en AWS y proyecciones de costos futuros?",
    "options": [
      "AWS Cost and Usage Report",
      "AWS Budgets",
      "Cost Explorer",
      "Amazon CloudWatch"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Cost Explorer ofrece gráficos interactivos para visualizar patrones históricos de gasto y pronosticar costos futuros de AWS."
  },
  {
    "id": 707,
    "question": "Una empresa está migrando a la nube de AWS en lugar de ejecutar su infraestructura en las instalaciones. ¿Cuáles de las siguientes son ventajas de esta migración? (Seleccione dos).",
    "options": [
      "Eliminación de la necesidad de realizar auditorías de seguridad",
      "Mayor alcance global y agilidad",
      "Capacidad de implementar globalmente en minutos",
      "Eliminación del costo de los miembros del personal de TI",
      "Redundancia predeterminada para todos los servicios de cómputo"
    ],
    "correct": [
      1,
      2
    ],
    "multiple": true,
    "explanation": "Migrar a AWS aporta mayor alcance global, agilidad y la capacidad de desplegar aplicaciones en todo el mundo en cuestión de minutos."
  },
  {
    "id": 708,
    "question": "¿Qué servicio de AWS utiliza ubicaciones de borde (edge locations) para almacenar contenido en caché?",
    "options": [
      "Amazon Kinesis",
      "Amazon Simple Queue Service (Amazon SQS)",
      "Amazon CloudFront",
      "Amazon Route 53"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon CloudFront es la CDN de AWS que almacena contenido estático y dinámico en caché en ubicaciones de borde para ofrecer baja latencia."
  },
  {
    "id": 709,
    "question": "Una empresa desea acceder de forma segura a un bucket de Amazon S3 desde una instancia de Amazon EC2 sin acceder a Internet. ¿Qué debe utilizar la empresa para lograr este objetivo?",
    "options": [
      "Conexión VPN",
      "Internet gateway",
      "VPC endpoint",
      "NAT gateway"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Un VPC endpoint (específicamente un Gateway Endpoint para S3) permite conectar la VPC directamente a Amazon S3 de forma privada sin pasar por Internet."
  },
  {
    "id": 710,
    "question": "Una empresa desea un servicio de AWS que pueda automatizar la implementación de software en instancias de Amazon EC2 e instancias locales. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS CodeCommit",
      "AWS CodeBuild",
      "AWS CodeDeploy",
      "AWS CodePipeline"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS CodeDeploy automatiza el despliegue de aplicaciones tanto en instancias Amazon EC2 como en servidores locales, Lambda y ECS."
  },
  {
    "id": 711,
    "question": "¿Qué servicios de AWS son sin servidor (serverless)? (Seleccione dos).",
    "options": [
      "AWS Fargate",
      "Amazon Managed Streaming for Apache Kafka",
      "Amazon EMR",
      "Amazon S3",
      "Amazon EC2"
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "AWS Fargate (cómputo sin servidor para contenedores) y Amazon S3 (almacenamiento de objetos sin servidor) no requieren aprovisionar ni administrar servidores."
  },
  {
    "id": 712,
    "question": "Una empresa desea mejorar continuamente los procesos y procedimientos para aportar valor al negocio. ¿Qué pilar del AWS Well-Architected Framework representa este objetivo?",
    "options": [
      "Eficiencia del rendimiento",
      "Excelencia operativa",
      "Fiabilidad",
      "Sostenibilidad"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "El pilar de Excelencia operativa se enfoca en ejecutar y monitorear sistemas para entregar valor comercial y mejorar continuamente los procesos y procedimientos."
  },
  {
    "id": 713,
    "question": "¿Cuál de las siguientes es una responsabilidad del cliente según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Aplicar parches de seguridad a los dispositivos de infraestructura de Amazon S3.",
      "Proporcionar seguridad física para los centros de datos de AWS.",
      "Instalar actualizaciones del sistema operativo en Lambda@Edge.",
      "Implementar la autenticación multifactor (MFA) para las cuentas de usuario de IAM."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "El cliente es responsable de gestionar las identidades y habilitar controles de seguridad como MFA para sus usuarios de IAM."
  },
  {
    "id": 714,
    "question": "¿Qué servicio de AWS debe usar una empresa para organizar, caracterizar y buscar grandes cantidades de imágenes?",
    "options": [
      "Amazon Transcribe",
      "Amazon Rekognition",
      "Amazon Aurora",
      "Amazon QuickSight"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Rekognition utiliza aprendizaje profundo para analizar, etiquetar, organizar y buscar objetos, personas y escenas en grandes bibliotecas de imágenes."
  },
  {
    "id": 715,
    "question": "¿Qué servicio de AWS está siempre disponible de forma gratuita para los usuarios?",
    "options": [
      "Amazon Athena",
      "AWS Identity and Access Management (IAM)",
      "AWS Secrets Manager",
      "Amazon ElastiCache"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS IAM es un servicio gratuito disponible para todos los clientes de AWS sin cargos adicionales."
  },
  {
    "id": 716,
    "question": "Una empresa necesita ejecutar algunas cargas de trabajo en las instalaciones por normativas y otras en la nube de AWS, utilizando las mismas llamadas a la API para ambos entornos. ¿Qué servicio o característica de AWS debe usar?",
    "options": [
      "Hosts Dedicados",
      "AWS Outposts",
      "Zonas de Disponibilidad",
      "AWS Wavelength"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Outposts extiende la infraestructura, servicios y APIs nativas de AWS directamente al centro de datos local del cliente."
  },
  {
    "id": 717,
    "question": "¿Cuál es el caso de uso recomendado para las instancias Bajo Demanda (On-Demand) de Amazon EC2?",
    "options": [
      "Una carga de trabajo de estado estable que requiere una configuración específica de EC2 durante un largo período",
      "Una carga de trabajo que puede interrumpirse para un proyecto que requiere el menor costo posible",
      "Una carga de trabajo impredecible que no requiere un compromiso a largo plazo",
      "Una carga de trabajo que se espera que se ejecute durante más de 1 año"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las instancias On-Demand son ideales para cargas de trabajo a corto plazo, con picos o impredecibles que no requieren compromisos a largo plazo."
  },
  {
    "id": 718,
    "question": "Una empresa desea utilizar una solución de red de AWS que pueda actuar como una puerta de enlace centralizada entre múltiples VPCs y redes locales. ¿Qué servicio o característica de AWS cumple con este requisito?",
    "options": [
      "Gateway VPC endpoint",
      "AWS Direct Connect",
      "AWS Transit Gateway",
      "AWS PrivateLink"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Transit Gateway actúa como un concentrador central que interconecta múltiples VPCs y redes locales mediante una topología hub-and-spoke."
  },
  {
    "id": 719,
    "question": "Un administrador observó que ayer se eliminaron varios recursos de AWS. ¿Qué servicio de AWS ayudará a identificar la causa y determinar qué usuario eliminó los recursos?",
    "options": [
      "AWS CloudTrail",
      "Amazon Inspector",
      "Amazon GuardDuty",
      "AWS Trusted Advisor"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS CloudTrail registra todas las llamadas a la API en la cuenta de AWS, permitiendo rastrear qué usuario eliminó cada recurso y cuándo ocurrió."
  },
  {
    "id": 720,
    "question": "Para ayudar a las empresas con el cumplimiento del Estándar de Seguridad de Datos de la Industria de Tarjetas de Pago (PCI DSS) en la nube, AWS proporciona:",
    "options": [
      "inspecciones físicas de centros de datos con cita previa.",
      "certificaciones de cumplimiento PCI requeridas para cualquier aplicación que se ejecute en AWS.",
      "un informe de Atestación de Cumplimiento (AOC) de AWS para servicios específicos de AWS.",
      "servicios profesionales de cumplimiento PCI."
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS proporciona un informe de Atestación de Cumplimiento (AOC) emitido por un auditor independiente (QSA) que valida el cumplimiento PCI DSS de los servicios de AWS."
  },
  {
    "id": 721,
    "question": "¿En qué situación debe una empresa crear un usuario de IAM en lugar de un rol de IAM?",
    "options": [
      "Cuando una aplicación que se ejecuta en instancias de Amazon EC2 requiere acceso a otros servicios de AWS",
      "Cuando la empresa crea credenciales de acceso de AWS para personas individuales",
      "Cuando la empresa crea una aplicación en un teléfono móvil que realiza solicitudes a AWS",
      "Cuando la empresa necesita agregar usuarios a grupos de IAM",
      "Cuando los usuarios se autentican en la red corporativa y desean usar AWS sin iniciar sesión por segunda vez"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Los usuarios de IAM se crean para personas individuales que necesitan acceso persistente a AWS, mientras que los roles se usan para acceso temporal de aplicaciones, servicios o usuarios federados."
  },
  {
    "id": 722,
    "question": "Una empresa aloja una aplicación web en múltiples instancias de Amazon EC2 y desea distribuir su tráfico entre ellas proporcionando un único punto de contacto a los clientes web. ¿Qué servicio de AWS puede hacer esto?",
    "options": [
      "VPC endpoints",
      "Application Load Balancer",
      "NAT gateway",
      "Internet gateway"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Application Load Balancer proporciona un único punto de contacto (DNS) y distribuye el tráfico HTTP/HTTPS entre múltiples instancias EC2 saludables."
  },
  {
    "id": 723,
    "question": "¿Cuál es el volumen total de datos que se puede almacenar en Amazon S3?",
    "options": [
      "10 PB",
      "50 PB",
      "100 PB",
      "Prácticamente ilimitado (Virtually unlimited)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon S3 ofrece una capacidad de almacenamiento prácticamente ilimitada; aunque cada objeto tiene un límite de 5 TB, no hay límite en la cantidad total de objetos."
  },
  {
    "id": 724,
    "question": "¿Qué principio de diseño está relacionado con el pilar de Fiabilidad según el AWS Well-Architected Framework?",
    "options": [
      "Probar los procedimientos de recuperación",
      "Experimentar con más frecuencia",
      "Expandirse globalmente en minutos",
      "Analizar y atribuir el gasto"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Probar los procedimientos de recuperación es un principio de diseño fundamental del pilar de Fiabilidad para validar que los sistemas se recuperan ante fallos."
  },
  {
    "id": 725,
    "question": "Una empresa almacena datos en un bucket de Amazon S3. ¿Qué tarea es responsabilidad de AWS?",
    "options": [
      "Configurar una política de ciclo de vida de S3.",
      "Activar S3 Versioning.",
      "Configurar políticas de bucket de S3.",
      "Proteger la infraestructura que respalda el almacenamiento de S3."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS es responsable de proteger la infraestructura subyacente de Amazon S3, mientras que el cliente configura políticas de bucket, versionado y ciclo de vida."
  },
  {
    "id": 726,
    "question": "Una empresa desea transferir un servidor virtual Windows Server 2022 desde su centro de datos a AWS y convertirlo automáticamente para ejecutarse directamente en la infraestructura de AWS. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS DataSync",
      "AWS Database Migration Service (AWS DMS)",
      "AWS Application Discovery Service",
      "AWS Application Migration Service"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Application Migration Service (MGN) replica servidores físicos o virtuales y los convierte automáticamente para ejecutarse de forma nativa en AWS."
  },
  {
    "id": 727,
    "question": "¿Qué servicio de AWS es un servicio de base de datos NoSQL totalmente administrado?",
    "options": [
      "Amazon RDS",
      "Amazon Redshift",
      "Amazon DynamoDB",
      "Amazon Aurora"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon DynamoDB es el servicio de base de datos NoSQL clave-valor y de documentos totalmente administrado de AWS."
  },
  {
    "id": 728,
    "question": "Una empresa implementó una aplicación en múltiples Regiones de AWS en todo el mundo y desea mejorar el rendimiento y la disponibilidad de la aplicación. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Global Accelerator",
      "Amazon DataZone",
      "AWS Cloud Map",
      "AWS Auto Scaling"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Global Accelerator enruta el tráfico a través de la red global de AWS hacia el punto de enlace regional más cercano y saludable mediante direcciones IP estáticas anycast."
  },
  {
    "id": 729,
    "question": "Una empresa desea migrar su base de datos SQL Server local a la nube de AWS y quiere que AWS se encargue de la administración diaria de la base de datos. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon EC2 para Microsoft SQL Server",
      "Amazon DynamoDB",
      "Amazon RDS",
      "Amazon Aurora"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon RDS admite Microsoft SQL Server como servicio administrado, encargándose de parches, copias de seguridad y administración rutinaria."
  },
  {
    "id": 730,
    "question": "Una empresa necesita filtrado de red sin estado (stateless) para su VPC. ¿Qué servicio, herramienta o característica de AWS cumple con este requisito?",
    "options": [
      "AWS PrivateLink",
      "Grupo de seguridad (Security group)",
      "Lista de control de acceso a la red (Network ACL)",
      "AWS WAF"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las listas de control de acceso a la red (Network ACLs) realizan filtrado de tráfico sin estado a nivel de subred en una VPC."
  },
  {
    "id": 731,
    "question": "¿Qué opción es una ventaja de la computación en la nube de AWS que minimiza los costos variables?",
    "options": [
      "Alta disponibilidad",
      "Economías de escala",
      "Alcance global",
      "Agilidad"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las economías de escala masivas de AWS reducen el costo unitario de la infraestructura, lo que se traduce en precios de pago por uso más bajos para los clientes."
  },
  {
    "id": 732,
    "question": "Una empresa desea migrar sus aplicaciones basadas en servidor a la nube de AWS y determinar el costo total de propiedad (TCO) de sus recursos de cómputo alojados en AWS. ¿Qué combinación de servicios o herramientas de AWS cumple con estos requisitos? (Seleccione dos).",
    "options": [
      "AWS Pricing Calculator",
      "Migration Evaluator",
      "AWS Support Center",
      "AWS Application Discovery Service",
      "AWS Database Migration Service (AWS DMS)"
    ],
    "correct": [
      0,
      1
    ],
    "multiple": true,
    "explanation": "AWS Pricing Calculator estima los costos de los recursos en AWS y Migration Evaluator analiza la infraestructura local para generar casos de negocio y estimaciones de TCO."
  },
  {
    "id": 733,
    "question": "Una empresa tiene lagos de datos (data lakes) diseñados para cargas de trabajo de computación de alto rendimiento (HPC). ¿Qué tipo de instancia de Amazon EC2 debe usar?",
    "options": [
      "Instancias de propósito general (General purpose)",
      "Instancias optimizadas para cómputo (Compute optimized)",
      "Instancias optimizadas para memoria (Memory optimized)",
      "Instancias optimizadas para almacenamiento (Storage optimized)"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Las instancias optimizadas para almacenamiento ofrecen alto rendimiento de E/S (IOPS) y baja latencia para acceder a grandes volúmenes de datos locales."
  },
  {
    "id": 734,
    "question": "¿Qué beneficios obtiene una empresa cuando pasa de una arquitectura de TI local a la nube de AWS? (Seleccione dos).",
    "options": [
      "Reducción o eliminación de tareas de resolución de problemas de hardware, planificación de capacidad y adquisiciones",
      "Eliminación de la necesidad de personal de TI capacitado",
      "Configuración automática de seguridad de todas las aplicaciones migradas a la nube",
      "Eliminación de la necesidad de planificación de recuperación ante desastres",
      "Implementación más rápida de nuevas características y aplicaciones"
    ],
    "correct": [
      0,
      4
    ],
    "multiple": true,
    "explanation": "Migrar a AWS elimina el mantenimiento de hardware físico y la planificación rígida de capacidad, y acelera el despliegue de nuevas aplicaciones y funciones."
  },
  {
    "id": 735,
    "question": "Una empresa planea migrar a la nube de AWS, está llevando a cabo una transformación organizacional y desea responder mejor a las consultas y comentarios de los clientes. Según AWS CAF, ¿qué tareas debe realizar? (Seleccione dos).",
    "options": [
      "Realinear los equipos para centrarse en productos y flujos de valor.",
      "Crear nuevas propuestas de valor con nuevos productos y servicios.",
      "Usar métodos ágiles para iterar y evolucionar rápidamente.",
      "Usar una nueva plataforma de datos y análisis para crear información procesable.",
      "Migrar y modernizar la infraestructura heredada."
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "Según AWS CAF, realinear equipos en torno a productos y flujos de valor y aplicar métodos ágiles mejora directamente la capacidad de respuesta hacia los clientes."
  },
  {
    "id": 736,
    "question": "Una empresa que planea migrar a AWS está ubicada en un área aislada con conectividad a Internet limitada y necesita realizar procesamiento local de datos sin una conexión estable. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon S3",
      "AWS Snowball Edge",
      "AWS Storage Gateway",
      "AWS Backup"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Snowball Edge proporciona capacidad de cómputo y almacenamiento local en el borde para entornos con conectividad limitada o nula."
  },
  {
    "id": 737,
    "question": "Una empresa desea crear consultas de grafos para la detección de patrones de fraude en tiempo real. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "Amazon Neptune",
      "Amazon DynamoDB",
      "Amazon Timestream",
      "Amazon Forecast"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon Neptune es una base de datos de grafos totalmente administrada ideal para analizar relaciones complejas y detectar fraudes en tiempo real."
  },
  {
    "id": 738,
    "question": "Una empresa desea migrar a la nube de AWS y necesita la capacidad de adquirir recursos cuando son necesarios y liberarlos cuando ya no lo son. ¿Qué concepto de arquitectura de la nube de AWS cumple con estos requisitos?",
    "options": [
      "Elasticidad",
      "Disponibilidad",
      "Fiabilidad",
      "Durabilidad"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "La elasticidad permite escalar recursos hacia arriba cuando aumenta la demanda y liberarlos automáticamente cuando disminuye."
  },
  {
    "id": 739,
    "question": "Una empresa desea implementar una aplicación web como aplicación en contenedores usando un servicio administrado que pueda crear automáticamente imágenes de contenedor desde el código fuente y desplegarla. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Elastic Beanstalk",
      "Amazon Elastic Container Service (Amazon ECS)",
      "AWS App Runner",
      "Amazon EC2"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS App Runner compila automáticamente imágenes de contenedor a partir del código fuente y despliega y escala aplicaciones web y APIs sin administrar infraestructura."
  },
  {
    "id": 740,
    "question": "Una empresa trasladó toda su infraestructura a AWS. Para planificar cada trimestre, el equipo de finanzas desea rastrear los datos de costos y uso de meses anteriores y generar informes automáticamente. ¿Qué servicio o característica de AWS debe usar?",
    "options": [
      "Amazon Detective",
      "AWS Pricing Calculator",
      "AWS Budgets",
      "AWS Savings Plans"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Budgets permite rastrear costos y uso y programar informes automáticos (AWS Budgets Reports) de forma periódica."
  },
  {
    "id": 741,
    "question": "¿Qué perspectiva del AWS Cloud Adoption Framework (AWS CAF) se enfoca en información en tiempo real y responde preguntas sobre estrategia?",
    "options": [
      "Operaciones",
      "Personas",
      "Negocio",
      "Plataforma"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "La perspectiva de Negocio de AWS CAF se centra en alinear la estrategia de la nube con los resultados comerciales y tomar decisiones estratégicas basadas en datos."
  },
  {
    "id": 742,
    "question": "Una empresa desea migrar sistemas críticos de producción locales a instancias de Amazon EC2 que se utilizarán durante al menos 3 años y quiere minimizar el costo. ¿Qué solución cumple con estos requisitos?",
    "options": [
      "Instancias Bajo Demanda (On-Demand)",
      "Instancias Reservadas",
      "Instancias Spot",
      "Capa gratuita de AWS (AWS Free Tier)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Instancias Reservadas ofrecen hasta un 75% de descuento y capacidad garantizada para cargas de producción críticas con un compromiso de 3 años."
  },
  {
    "id": 743,
    "question": "¿Qué concepto del AWS Well-Architected Framework representa la capacidad de un sistema para permanecer funcional cuando encuentra problemas operativos?",
    "options": [
      "Consistencia",
      "Elasticidad",
      "Durabilidad",
      "Latencia"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "La durabilidad se refiere a la capacidad de un sistema de resistir fallos y preservar datos e integridad operativa frente a problemas."
  },
  {
    "id": 744,
    "question": "¿Qué pilar del AWS Well-Architected Framework se enfoca en la capacidad de recuperarse automáticamente de interrupciones del servicio?",
    "options": [
      "Seguridad",
      "Eficiencia del rendimiento",
      "Excelencia operativa",
      "Fiabilidad"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "El pilar de Fiabilidad se centra en la capacidad de un sistema para recuperarse automáticamente de fallos e interrupciones y satisfacer la demanda."
  },
  {
    "id": 745,
    "question": "Una empresa tiene varias bases de datos basadas en SQL en un centro de datos y necesita migrarlas a AWS para reducir el costo de operar servidores físicos con la MENOR sobrecarga operativa. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Instancias de Amazon EC2",
      "Amazon RDS",
      "Amazon DynamoDB",
      "OpenSearch"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon RDS es un servicio administrado para bases de datos relacionales SQL que automatiza parches, copias de seguridad y mantenimiento con mínima sobrecarga operativa."
  },
  {
    "id": 746,
    "question": "Una empresa desea crear, entrenar e implementar modelos de machine learning (ML). ¿Qué servicio de AWS puede usar para cumplir este requisito?",
    "options": [
      "Amazon Personalize",
      "Amazon Comprehend",
      "Amazon Forecast",
      "Amazon SageMaker"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon SageMaker es el servicio totalmente administrado de AWS para construir, entrenar e implementar modelos de machine learning a escala."
  },
  {
    "id": 747,
    "question": "¿Qué servicio o herramienta de AWS proporciona recomendaciones para ayudar a los usuarios a ajustar el tamaño (rightsize) de las instancias de Amazon EC2 según los datos históricos de uso?",
    "options": [
      "AWS Pricing Calculator",
      "AWS Compute Optimizer",
      "AWS App Runner",
      "AWS Systems Manager"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Compute Optimizer analiza métricas históricas mediante machine learning para recomendar tamaños y tipos óptimos de instancias EC2."
  },
  {
    "id": 748,
    "question": "Una empresa desea explorar y analizar datos en Amazon S3 mediante un lenguaje de programación (SQL). ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon Kendra",
      "Amazon Athena",
      "Amazon Comprehend",
      "Amazon SageMaker"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Athena es un servicio interactivo sin servidor que permite explorar y consultar datos directamente en Amazon S3 utilizando SQL estándar."
  },
  {
    "id": 749,
    "question": "Una empresa necesita ejecutar una aplicación en instancias de Amazon EC2 sin interrupciones. ¿Qué opción de compra de instancias EC2 cumplirá este requisito de manera MÁS rentable?",
    "options": [
      "Instancias Reservadas Estándar (Standard Reserved Instances)",
      "Instancias Reservadas Convertibles (Convertible Reserved Instances)",
      "Instancias Bajo Demanda (On-Demand)",
      "Instancias Spot"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Las Instancias Reservadas Estándar ofrecen el mayor descuento frente a On-Demand y garantizan ejecución continua sin interrupciones."
  },
  {
    "id": 750,
    "question": "Una empresa desea un servicio totalmente administrado que centralice y automatice la protección de datos en los servicios de AWS y cargas de trabajo híbridas. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Artifact",
      "AWS Backup",
      "AWS Batch",
      "AWS Shield"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Backup centraliza y automatiza las copias de seguridad y la protección de datos en múltiples servicios de AWS y entornos híbridos."
  },
  {
    "id": 751,
    "question": "Una empresa planea migrar su aplicación local a la nube de AWS y necesita recopilar datos de uso y configuración de los componentes de la aplicación. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Database Migration Service (AWS DMS)",
      "AWS Transfer Family",
      "AWS Application Discovery Service",
      "AWS Global Accelerator"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Application Discovery Service recopila datos de utilización, configuración y dependencias de servidores locales para planificar migraciones."
  },
  {
    "id": 752,
    "question": "¿Qué principio de diseño se alinea con el pilar de Eficiencia del rendimiento del AWS Well-Architected Framework?",
    "options": [
      "Usar arquitecturas sin servidor (serverless)",
      "Escalar horizontalmente",
      "Medir el costo de las cargas de trabajo",
      "Usar servicios administrados"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Usar arquitecturas sin servidor es un principio de diseño del pilar de Eficiencia del rendimiento, ya que elimina la sobrecarga de administrar servidores y escala automáticamente."
  },
  {
    "id": 753,
    "question": "Una empresa desea proporcionar baja latencia a sus usuarios en todo el mundo. ¿Qué característica de la nube de AWS cumple con este requisito?",
    "options": [
      "Infraestructura global",
      "Precios de pago por uso",
      "Servicios administrados",
      "Economías de escala"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "La infraestructura global de AWS (Regiones, Zonas de Disponibilidad y ubicaciones de borde) permite desplegar aplicaciones cerca de los usuarios para reducir la latencia."
  },
  {
    "id": 754,
    "question": "¿Qué tipo de carga de trabajo debe ejecutar una empresa en instancias Spot de Amazon EC2?",
    "options": [
      "Una carga de trabajo de estado estable que requiere una configuración específica de EC2 durante un largo período",
      "Una carga de trabajo que puede interrumpirse y puede controlar los costos",
      "Una carga de trabajo de estado estable que no requiere un compromiso a largo plazo",
      "Una carga de trabajo que no puede interrumpirse y puede controlar los costos"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las instancias Spot están diseñadas para cargas de trabajo flexibles y tolerantes a interrupciones que buscan maximizar el ahorro de costos."
  },
  {
    "id": 755,
    "question": "Una empresa tiene varias cuentas de AWS, necesita recibir una factura consolidada de AWS y debe administrar la seguridad y el cumplimiento de forma centralizada. ¿Qué servicio o característica de AWS debe usar?",
    "options": [
      "AWS Cost and Usage Report",
      "AWS Organizations",
      "AWS Config",
      "AWS Security Hub"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Organizations ofrece facturación consolidada y políticas de control de servicios (SCPs) para gobernar la seguridad y el cumplimiento en múltiples cuentas."
  },
  {
    "id": 756,
    "question": "¿Para qué caso de uso son MÁS rentables las instancias Bajo Demanda (On-Demand) de Amazon EC2?",
    "options": [
      "Transcodificación de video intensiva en cómputo que se puede reiniciar si es necesario",
      "Una instancia en uso continuo durante 1 mes para realizar pruebas de control de calidad",
      "Una instancia que ejecuta un servidor web que funcionará durante 1 año",
      "Una instancia que ejecuta una base de datos que funcionará durante 3 años"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las instancias On-Demand son la opción más rentable para cargas a corto plazo (como pruebas de 1 mes) que no justifican compromisos de 1 a 3 años ni toleran interrupciones."
  },
  {
    "id": 757,
    "question": "Una empresa ha desarrollado una nueva aplicación interna y no tiene forma de determinar ni predecir la demanda de uso que creará. ¿Qué beneficio de la computación en la nube de AWS está buscando?",
    "options": [
      "Fácil de usar",
      "Rentable",
      "Seguro",
      "Escalable y de alto rendimiento"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "La escalabilidad en AWS permite ajustar recursos automáticamente ante una demanda impredecible manteniendo un alto rendimiento."
  },
  {
    "id": 758,
    "question": "¿Qué oferta de AWS puede analizar el entorno de AWS de una empresa para descubrir vulnerabilidades de seguridad en instancias de Amazon EC2?",
    "options": [
      "Amazon Inspector",
      "Amazon Macie",
      "AWS Shield Standard",
      "Grupos de seguridad"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon Inspector es un servicio automatizado de gestión de vulnerabilidades que analiza instancias EC2 y contenedores en busca de vulnerabilidades de software y exposición de red."
  },
  {
    "id": 759,
    "question": "Una empresa planea incorporar nuevos empleados que trabajarán de forma remota y necesita configurar escritorios virtuales Windows accesibles desde cualquier lugar mediante computadora o navegador web. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Hosts Dedicados",
      "AWS Global Accelerator",
      "Amazon WorkSpaces",
      "Amazon CloudFront"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Amazon WorkSpaces ofrece escritorios virtuales Windows o Linux totalmente administrados en la nube, accesibles desde múltiples dispositivos y navegadores web."
  },
  {
    "id": 760,
    "question": "Una empresa desea visualizar y administrar los costos y el uso de la nube de AWS durante un período de tiempo específico. ¿Qué servicio o característica de AWS cumple con estos requisitos?",
    "options": [
      "Cost Explorer",
      "Facturación consolidada",
      "AWS Organizations",
      "AWS Budgets"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Cost Explorer proporciona una interfaz gráfica para visualizar, filtrar y analizar los costos y el uso de AWS a lo largo del tiempo."
  },
  {
    "id": 761,
    "question": "¿Qué servicio de AWS admite motores de bases de datos MySQL?",
    "options": [
      "Amazon DynamoDB",
      "Amazon RDS",
      "Amazon DocumentDB (con compatibilidad con MongoDB)",
      "Amazon ElastiCache"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon RDS admite múltiples motores de bases de datos relacionales administrados, incluido MySQL."
  },
  {
    "id": 762,
    "question": "Una empresa compró Instancias Reservadas Estándar (RIs) de Amazon EC2 pero necesita mover parte de la carga de trabajo a una familia de instancias diferente. ¿Cómo puede aprovechar las RIs Estándar que ya no necesita?",
    "options": [
      "Contactar al equipo de AWS Support y pedirles que vendan las RIs Estándar",
      "Vender las RIs Estándar en el Amazon EC2 Reserved Instance Marketplace",
      "Vender las RIs Estándar como vendedor externo en AWS Marketplace",
      "Convertir las RIs Estándar a Savings Plans"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Las Instancias Reservadas Estándar no utilizadas pueden venderse a otros clientes de AWS a través del Amazon EC2 Reserved Instance Marketplace."
  },
  {
    "id": 763,
    "question": "Una empresa lanzará una aplicación crítica para el negocio. Antes del lanzamiento necesita planificación estratégica de AWS y, durante el lanzamiento, gestión de eventos de infraestructura y soporte en tiempo real. ¿Qué debe hacer?",
    "options": [
      "Acceder a AWS Trusted Advisor",
      "Contactar a AWS Partner Network (APN)",
      "Suscribirse a AWS Enterprise Support",
      "Contactar a AWS Professional Services"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Enterprise Support incluye un TAM para planificación estratégica y AWS Infrastructure Event Management (IEM) con soporte en tiempo real durante lanzamientos críticos."
  },
  {
    "id": 764,
    "question": "Una empresa desea mejorar la productividad de los empleados brindándoles una única interfaz de búsqueda inteligente para buscar preguntas y recuperar respuestas específicas. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon Connect",
      "Amazon Kendra",
      "Amazon Lex",
      "Amazon Comprehend"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon Kendra es un servicio de búsqueda empresarial inteligente impulsado por machine learning que recupera respuestas precisas de múltiples fuentes de datos."
  },
  {
    "id": 765,
    "question": "Una empresa desea una solución de Amazon S3 que proporcione acceso al almacenamiento de objetos en milisegundos de un solo dígito. ¿Qué solución cumple con estos requisitos?",
    "options": [
      "S3 Express One Zone",
      "S3 Standard",
      "S3 Glacier Flexible Retrieval",
      "S3 Glacier Instant Retrieval"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon S3 Standard ofrece baja latencia y alto rendimiento de propósito general para datos de acceso frecuente."
  },
  {
    "id": 766,
    "question": "Una empresa ejecuta una carga de trabajo ininterrumpible en Amazon EC2 24/7 y requerirá la misma familia y tipo de instancia durante los próximos 12 meses. ¿Qué combinación de opciones de compra debe elegir para optimizar al MÁXIMO los costos? (Seleccione dos).",
    "options": [
      "Instancia Reservada Estándar (Standard Reserved Instance)",
      "Instancia Reservada Convertible",
      "Compute Savings Plan",
      "Instancia Spot",
      "Pago total por adelantado (All Upfront payment)"
    ],
    "correct": [
      0,
      4
    ],
    "multiple": true,
    "explanation": "Combinar Instancias Reservadas Estándar con pago total por adelantado (All Upfront) maximiza el descuento para una carga fija e ininterrumpible de 12 meses."
  },
  {
    "id": 767,
    "question": "Una empresa desea ejecutar el código de su aplicación sin tener que aprovisionar ni administrar servidores. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Glue",
      "AWS Lambda",
      "AWS CodeDeploy",
      "Amazon CodeGuru"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Lambda es un servicio de cómputo sin servidor que ejecuta código en respuesta a eventos sin aprovisionar ni administrar servidores."
  },
  {
    "id": 768,
    "question": "Una empresa planea migrar a AWS y necesita comprender el uso y la configuración local existente, pero todavía no desea replicar sus cargas de trabajo a AWS. ¿Qué servicio o herramienta de AWS cumple con estos requisitos?",
    "options": [
      "AWS Application Discovery Service",
      "AWS Application Migration Service",
      "Cloud Migration Factory",
      "AWS Transfer Family"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Application Discovery Service recopila datos de uso y configuración locales para planificar la migración sin replicar todavía las cargas de trabajo."
  },
  {
    "id": 769,
    "question": "Una empresa desea permitir que sus empleados trabajen de forma remota usando escritorios Windows o Linux con acceso desde cualquier lugar y en cualquier momento mediante cualquier dispositivo compatible. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon WorkSpaces",
      "Amazon AppStream 2.0",
      "Amazon Keyspaces (for Apache Cassandra)",
      "AWS Cloud9"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Amazon WorkSpaces proporciona escritorios virtuales persistentes Windows y Linux accesibles de forma segura desde cualquier dispositivo compatible."
  },
  {
    "id": 770,
    "question": "Una empresa desea probar una nueva aplicación. ¿Qué principio de AWS ayudará a la empresa a probar la aplicación?",
    "options": [
      "Hacer compromisos a largo plazo a cambio de un descuento en costos.",
      "Escalar hacia arriba y hacia abajo cuando sea necesario sin compromisos a largo plazo.",
      "Tener control total sobre la infraestructura de la aplicación.",
      "Administrar todas las tareas de mantenimiento asociadas con la nube."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "La elasticidad y el modelo sin compromisos a largo plazo permiten aprovisionar recursos rápidamente para pruebas y eliminarlos al terminar."
  },
  {
    "id": 771,
    "question": "Una empresa planea lanzar un sitio web de comercio electrónico con muchas imágenes y desea mantener el costo dentro de un presupuesto específico. ¿Qué servicio o herramienta de AWS debe usar para monitorear los costos continuos del sitio web?",
    "options": [
      "AWS Cost Explorer",
      "AWS SDKs",
      "EC2 Image Builder",
      "AWS CloudFormation"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Cost Explorer permite visualizar, filtrar y monitorear de forma continua los costos y el uso de AWS por servicio o etiqueta."
  },
  {
    "id": 772,
    "question": "Una empresa implementó varias aplicaciones públicas detrás de Application Load Balancers y desea mejorar su rendimiento. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Global Accelerator",
      "Amazon Connect",
      "Amazon ElastiCache",
      "Amazon CloudWatch"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Global Accelerator mejora el rendimiento y la disponibilidad de aplicaciones públicas detrás de ALBs enrutando el tráfico por la red global de AWS."
  },
  {
    "id": 773,
    "question": "Una empresa tiene una aplicación local con tiempos de procesamiento inferiores a 5 minutos que se invoca solo unas pocas veces al día. ¿Qué servicio de AWS respaldará esta aplicación de la manera MÁS rentable?",
    "options": [
      "Amazon Elastic Container Service (Amazon ECS)",
      "AWS Lambda",
      "Amazon Elastic Kubernetes Service (Amazon EKS)",
      "Amazon EC2"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Lambda cobra solo por el tiempo de ejecución en milisegundos, lo que resulta muy económico para tareas cortas (< 15 min) e infrecuentes."
  },
  {
    "id": 774,
    "question": "Una empresa está aprendiendo sobre las perspectivas del AWS Cloud Adoption Framework (AWS CAF). ¿Qué perspectiva de AWS CAF aborda la capacidad de gestión de estrategias (strategy management)?",
    "options": [
      "Perspectiva de Negocio",
      "Perspectiva de Personas",
      "Perspectiva de Gobernanza",
      "Perspectiva de Operaciones"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "La perspectiva de Negocio de AWS CAF incluye la gestión de estrategias para alinear las inversiones en la nube con los objetivos comerciales."
  },
  {
    "id": 775,
    "question": "Una empresa desea consolidar sus centros de llamadas para mejorar la experiencia de voz y chat de los clientes con los agentes. ¿Qué servicio o herramienta de AWS cumple con estos requisitos?",
    "options": [
      "Amazon Simple Notification Service (Amazon SNS)",
      "AWS Support Center",
      "Amazon Cognito",
      "Amazon Connect"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "Amazon Connect es un centro de contacto omnicanal en la nube que unifica las interacciones de voz y chat con los clientes."
  },
  {
    "id": 776,
    "question": "Una empresa necesita aprovisionar instancias ininterrumpibles de Amazon EC2 cuando sea necesario y pagar la capacidad de cómputo por segundo. ¿Qué opción de compra de EC2 cumple con estos requisitos?",
    "options": [
      "Instancias Reservadas",
      "Instancias Spot",
      "Instancias Bajo Demanda (On-Demand)",
      "Instancias Dedicadas"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las instancias On-Demand permiten aprovisionar capacidad ininterrumpible bajo demanda con facturación por segundo y sin compromisos."
  },
  {
    "id": 777,
    "question": "¿Qué servicio de AWS puede migrar instancias de Amazon EC2 de una Región de AWS a otra?",
    "options": [
      "AWS Application Migration Service",
      "AWS Database Migration Service (AWS DMS)",
      "AWS DataSync",
      "AWS Migration Hub"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS Application Migration Service (MGN) permite replicar y migrar servidores, incluidas instancias EC2 entre distintas Regiones de AWS."
  },
  {
    "id": 778,
    "question": "Una empresa necesita bloquear ataques de inyección SQL. ¿Qué servicio o característica de AWS proporciona esta funcionalidad?",
    "options": [
      "AWS WAF",
      "Network ACLs",
      "Grupos de seguridad",
      "AWS Trusted Advisor"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "AWS WAF inspecciona solicitudes HTTP/HTTPS en la capa de aplicación y bloquea ataques web comunes como inyección SQL y XSS."
  },
  {
    "id": 779,
    "question": "Una empresa desea ejecutar su aplicación en instancias de Amazon EC2 pero necesita mantenerla en sus instalaciones locales para cumplir con un requisito normativo. ¿Qué oferta de AWS cumple con estos requisitos?",
    "options": [
      "Instancias Dedicadas",
      "Amazon CloudFront",
      "AWS Fargate",
      "AWS Outposts"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "AWS Outposts lleva hardware y servicios nativos de AWS (como EC2) directamente a las instalaciones locales para cumplir con requisitos de residencia de datos."
  },
  {
    "id": 780,
    "question": "Una empresa desea conectar sus servicios de AWS compatibles y sus VPCs sin exponer su tráfico interno al Internet público. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon Inspector",
      "AWS PrivateLink",
      "Amazon Connect",
      "AWS Internet Gateway"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS PrivateLink proporciona conectividad privada entre VPCs y servicios de AWS manteniendo todo el tráfico dentro de la red privada de AWS."
  },
  {
    "id": 781,
    "question": "¿Qué servicio de AWS puede administrar permisos para recursos de AWS mediante políticas?",
    "options": [
      "Amazon Inspector",
      "Amazon Detective",
      "AWS Identity and Access Management (IAM)",
      "Amazon GuardDuty"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS IAM utiliza políticas en formato JSON para definir y administrar permisos granulares sobre los recursos de AWS."
  },
  {
    "id": 782,
    "question": "Una empresa necesita ejecutar parte de su carga de trabajo en la nube de AWS y mantener otra parte en su propio centro de datos local por motivos de cumplimiento. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Config",
      "AWS Outposts",
      "Amazon Lightsail",
      "Amazon Connect"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Outposts permite ejecutar infraestructura y servicios de AWS dentro del centro de datos local para arquitecturas híbridas con requisitos de cumplimiento."
  },
  {
    "id": 783,
    "question": "Una empresa desea implementar una aplicación que almacena datos en una base de datos relacional y quiere que AWS administre tareas como copias de seguridad automatizadas e instantáneas. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "Amazon DocumentDB",
      "Amazon RDS",
      "Amazon Elastic Block Store (Amazon EBS)",
      "Amazon S3"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Amazon RDS administra bases de datos relacionales e incluye copias de seguridad automatizadas e instantáneas gestionadas por AWS."
  },
  {
    "id": 784,
    "question": "Una empresa que opera servidores locales decide iniciar una nueva línea de negocio y requiere servidores adicionales. ¿Qué ventaja de la computación en la nube puede ayudarle a aprovisionar infraestructura adicional lo más rápido posible?",
    "options": [
      "Beneficiarse de economías de escala masivas",
      "Aumentar la velocidad y la agilidad",
      "Cambiar gastos fijos por gastos variables",
      "Expandirse globalmente en minutos"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Aumentar la velocidad y la agilidad permite aprovisionar nuevos recursos de TI en minutos en lugar de esperar semanas por hardware físico."
  },
  {
    "id": 785,
    "question": "Una empresa que tiene un plan AWS Enterprise Support necesita proteger sus aplicaciones contra ataques DDoS y requiere acceso al AWS DDoS Response Team (DRT) las 24 horas del día, los 7 días de la semana. ¿Qué servicio de AWS cumple con estos requisitos?",
    "options": [
      "AWS Shield Standard",
      "AWS Shield Advanced",
      "AWS Firewall Manager",
      "AWS WAF"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Shield Advanced proporciona protección DDoS avanzada y acceso 24/7 al AWS DDoS Response Team (DRT)."
  },
  {
    "id": 786,
    "question": "Una empresa desea conectar cargas de trabajo que se ejecutan en AWS con cargas de trabajo que se ejecutan en sus instalaciones locales. ¿Qué modelo de implementación cumple con este requisito?",
    "options": [
      "Nube híbrida (Hybrid cloud)",
      "Nube privada (Private cloud)",
      "Solo nube (Cloud only)",
      "Nube comunitaria (Community cloud)"
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "El modelo de nube híbrida conecta e integra recursos en la nube pública (AWS) con infraestructura local (on-premises)."
  },
  {
    "id": 787,
    "question": "¿Cómo se benefician los usuarios de la mayor velocidad y agilidad de la nube de AWS en comparación con los entornos locales tradicionales?",
    "options": [
      "Los usuarios obtienen almacenamiento gratuito ilimitado para todas las aplicaciones.",
      "Los usuarios pueden eliminar la necesidad de personal técnico de TI.",
      "Los usuarios pueden eliminar el tiempo necesario para planificar la capacidad de la carga de trabajo.",
      "Los usuarios pueden reducir el tiempo para aprovisionar recursos de TI."
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "La velocidad y agilidad de AWS reducen el tiempo de aprovisionamiento de recursos de TI de semanas o meses a solo minutos."
  },
  {
    "id": 788,
    "question": "¿Qué responsabilidad comparten el cliente y AWS según el modelo de responsabilidad compartida de AWS?",
    "options": [
      "Seguridad física de los centros de datos",
      "Disponibilidad de las Regiones de AWS",
      "Cifrado de datos en reposo",
      "Mantenimiento del hardware de red"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El cifrado de datos en reposo es compartido: AWS provee los mecanismos y servicios (como KMS), y el cliente decide habilitarlo y gestionar sus claves y políticas."
  },
  {
    "id": 789,
    "question": "Una empresa necesita revisar su historial de gastos en la nube de AWS por departamento, donde cada departamento tiene su propia cuenta de AWS. ¿Qué característica o herramienta de AWS puede usar?",
    "options": [
      "AWS Budgets",
      "Cost Explorer",
      "AWS Purchase Order Management",
      "AWS Cost Anomaly Detection"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Cost Explorer permite revisar y desglosar el historial de gastos entre múltiples cuentas vinculadas (por departamento, cuenta o etiqueta)."
  },
  {
    "id": 790,
    "question": "Una empresa desea que su carga de trabajo funcione de manera consistente y correcta. ¿Qué beneficio de la computación en la nube de AWS representa este objetivo?",
    "options": [
      "Seguridad",
      "Elasticidad",
      "Precios de pago por uso",
      "Fiabilidad"
    ],
    "correct": [
      3
    ],
    "multiple": false,
    "explanation": "La fiabilidad se refiere a la capacidad de una carga de trabajo para desempeñar su función prevista de manera consistente y correcta."
  },
  {
    "id": 791,
    "question": "Una empresa desea migrar a AWS evitando grandes pagos por adelantado y minimizando los costos iniciales durante la migración de infraestructura de TI. ¿Qué beneficio de la nube de AWS cumple con estos requisitos?",
    "options": [
      "Infraestructura global",
      "Alta disponibilidad",
      "Precios de pago por uso (Pay-as-you-go)",
      "Servicios administrados"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El modelo de precios de pago por uso elimina las grandes inversiones iniciales de capital y permite pagar solo por los recursos consumidos."
  },
  {
    "id": 792,
    "question": "¿Qué beneficio de la computación en la nube de AWS proporciona menor latencia entre los usuarios y las aplicaciones?",
    "options": [
      "Agilidad",
      "Economías de escala",
      "Alcance global (Global reach)",
      "Precios de pago por uso"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "El alcance global de AWS permite desplegar aplicaciones en Regiones y ubicaciones de borde cercanas a los usuarios, reduciendo la latencia de red."
  },
  {
    "id": 793,
    "question": "Una empresa está migrando su carga de trabajo de un entorno local a AWS. ¿Qué costos podrá eliminar con esta migración? (Seleccione dos).",
    "options": [
      "Costos de centros de datos",
      "Costos de seguridad de datos",
      "Costos fijos",
      "Costos de monitoreo",
      "Costos de capacitación y desarrollo"
    ],
    "correct": [
      0,
      2
    ],
    "multiple": true,
    "explanation": "Al migrar a AWS, la empresa elimina los costos de operar centros de datos físicos y los costos fijos de adquisición de hardware (CapEx)."
  },
  {
    "id": 794,
    "question": "Una empresa migró su aplicación principal a múltiples cargas de trabajo en la nube de AWS y desea mejorar su fiabilidad. ¿Qué principio de diseño en la nube debe implementar?",
    "options": [
      "Maximizar la utilización.",
      "Desacoplar los componentes.",
      "Ajustar el tamaño de los recursos.",
      "Adoptar un modelo de consumo."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Desacoplar los componentes mejora la fiabilidad y el aislamiento de fallos, evitando que el fallo de un componente afecte a toda la aplicación."
  },
  {
    "id": 795,
    "question": "¿Qué recurso está siempre disponible sin costo para los usuarios?",
    "options": [
      "AWS Developer Support",
      "AWS re:Post",
      "La API de AWS Support",
      "Un Administrador Técnico de Cuentas (TAM) de AWS"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS re:Post es la plataforma comunitaria gratuita de preguntas y respuestas de AWS, disponible sin costo para todos los usuarios."
  },
  {
    "id": 796,
    "question": "Una empresa necesita ejecutar sus cargas de trabajo personalizadas que no son de producción en AWS de forma rápida y rentable; estas cargas pueden recuperarse fácilmente de interrupciones. ¿Qué modelo de precios debe usar?",
    "options": [
      "Instancias Reservadas",
      "Instancias Bajo Demanda (On-Demand)",
      "Instancias Spot",
      "Hosts Dedicados"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "Las instancias Spot ofrecen el menor costo para cargas de trabajo no productivas y tolerantes a interrupciones."
  },
  {
    "id": 797,
    "question": "¿Por qué una revisión de AWS Well-Architected es una parte fundamental del proceso de diseño en la nube?",
    "options": [
      "Una revisión Well-Architected es obligatoria antes de que una carga de trabajo pueda ejecutarse en AWS.",
      "Una revisión Well-Architected ayuda a identificar brechas de diseño y a evaluar decisiones de diseño y documentos relacionados.",
      "Una revisión Well-Architected es un mecanismo de auditoría que forma parte de los requisitos de los acuerdos de nivel de servicio (SLA).",
      "Una revisión Well-Architected elimina la necesidad de auditorías continuas y pruebas de cumplimiento."
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "Una revisión Well-Architected es una evaluación opcional pero recomendada que identifica riesgos, brechas de diseño y mejoras frente a las prácticas recomendadas de AWS."
  },
  {
    "id": 798,
    "question": "¿Qué caso de uso de carga de trabajo es apropiado para AWS Lambda?",
    "options": [
      "Tareas que se ejecutan sin interrupción durante varios días",
      "Cargas de trabajo variables con tiempos de ejecución inferiores a 10 minutos",
      "Tareas de aprendizaje profundo que requieren una instancia con GPU",
      "Tareas que requieren una instancia de computación de alto rendimiento (HPC)"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Lambda tiene un límite máximo de 15 minutos por ejecución y es ideal para cargas de trabajo variables de corta duración."
  },
  {
    "id": 799,
    "question": "¿Qué información se encuentra en un informe de credenciales de AWS Identity and Access Management (IAM)? (Seleccione dos).",
    "options": [
      "La fecha y hora en que se utilizó por última vez la contraseña de un usuario de IAM para iniciar sesión en la Consola de administración de AWS.",
      "El tipo de dispositivo de autenticación multifactor (MFA) asignado a un usuario de IAM.",
      "El identificador del navegador User-Agent de cada usuario de IAM conectado actualmente.",
      "Si se ha habilitado la autenticación multifactor (MFA) para un usuario de IAM.",
      "El número de intentos fallidos de inicio de sesión de cada usuario de IAM en los últimos 30 días."
    ],
    "correct": [
      0,
      3
    ],
    "multiple": true,
    "explanation": "El informe de credenciales de IAM incluye cuándo se usó por última vez la contraseña de cada usuario y si tiene habilitado MFA."
  },
  {
    "id": 800,
    "question": "Una empresa ejecuta sus cargas de trabajo en las instalaciones y desea comparar el costo de ejecutarlas localmente con el costo de ejecutarlas en AWS. ¿Qué servicio de AWS cumple con este requisito?",
    "options": [
      "AWS Cost Explorer",
      "AWS Budgets",
      "AWS Pricing Calculator",
      "AWS Trusted Advisor"
    ],
    "correct": [
      2
    ],
    "multiple": false,
    "explanation": "AWS Pricing Calculator permite estimar el costo de ejecutar las cargas de trabajo en AWS para compararlo con los costos locales actuales."
  },
  {
    "id": 801,
    "question": "Una empresa desea crear e implementar aplicaciones que atenderán a usuarios de todo el mundo con una latencia de milisegundos de un solo dígito. ¿Qué servicio o recurso de AWS cumple con estos requisitos?",
    "options": [
      "AWS Direct Connect",
      "AWS Global Accelerator",
      "AWS Config",
      "Grupos de seguridad"
    ],
    "correct": [
      1
    ],
    "multiple": false,
    "explanation": "AWS Global Accelerator enruta el tráfico de usuarios globales a través de la red privada global de AWS hacia el punto de enlace saludable más cercano, reduciendo la latencia."
  },
  {
    "id": 802,
    "question": "Una empresa desea migrar una base de datos Microsoft SQL Server local a AWS y reutilizar sus licencias existentes en la nube. ¿Qué estrategia de licenciamiento cumple con estos requisitos?",
    "options": [
      "Usar Hosts Dedicados para seguir una estrategia de traer su propia licencia (BYOL).",
      "Comprar licencias de SQL Server a AWS.",
      "Convertir las licencias locales en licencias personalizadas.",
      "Migrar la base de datos sin licencias."
    ],
    "correct": [
      0
    ],
    "multiple": false,
    "explanation": "Los Hosts Dedicados proporcionan servidores físicos dedicados que permiten cumplir con los requisitos de licenciamiento BYOL para software como Microsoft SQL Server."
  }
];
