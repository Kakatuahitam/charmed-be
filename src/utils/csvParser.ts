import Papa from "papaparse";

export async function parseCSV(path){
  const csv = await fetch(`file://../../`).then( res => res.text() );
  return Papa.parse(csv);
}

export async function unparseCSV(data){
  // return await Papa.unparse(data);
  return "parse?"
}
