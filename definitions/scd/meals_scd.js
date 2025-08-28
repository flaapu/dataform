// este paquete nos ayuda a construir el modelo scd.
// el nombre "dataform-scd" viene del package.json
const scd = require("dataform-scd");

// ahora creo una tabla que se llame "source_data_scd" en BigQuery que sera incremental para agregar todos los datos
// ademas vamos a tener nuestras vistas ahi para poder tener nuestras dimensiones 
scd("source_data_meals_scd", {
// siempre vamos a necesitar una clave unica cuando hacemos este tipo de tablas para identificar si son el mismo campo o no
// en este caso como queremos entender si la tabla meals tiene duplicados, utilizamos su KEY
uniqueKey: "meal_id",
// es el campo DATE de la tabla meals que tiene el timestamp
timestamp: "date",
// A field that stores the hash value of the fields that we want to track changes in. If
// you do not want to use the hash comparison, you may omit this field or set it to null
// hash: "hash_value", // OPTIONAL
// colocamos el schema donde esta la tabla y el nombre de la tabla
source: {
schema: "raw",
name: "meals",
},
// como vamos a particionar la tabla en dimensionalidad, necesitamos que sea optima, por eso la particionamos, en este caso por fecha
incrementalConfig: {
bigquery: {
partitionBy: "date",
},
},
});