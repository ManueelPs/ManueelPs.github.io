function calcularDuracion(fechaInicioStr) {
  const meses = { 
    "Ene":0,"Feb":1,"Mar":2,"Abr":3,"May":4,"Jun":5,
    "Jul":6,"Ago":7,"Sep":8,"Oct":9,"Nov":10,"Dic":11 
  };
  const partes = fechaInicioStr.replace(".", "").split(" ");
  const mesInicio = meses[partes[0]];
  const anioInicio = parseInt(partes[1]);
  const actual = 1;
  const hoy = new Date();
  let anios = hoy.getFullYear() - anioInicio;
  let mesesDiff = (hoy.getMonth() - mesInicio) + actual; 

  if (mesesDiff <= 0) {
    anios--;
    mesesDiff += 12;
  }

  let resultado = "";
  if (anios > 0) resultado += `${anios} año${anios > 1 ? "s" : ""} `;
  if (mesesDiff > 0) resultado += `${mesesDiff} mes${mesesDiff > 1 ? "es" : ""}`;

  return resultado.trim();
}


document.addEventListener("DOMContentLoaded", () => {
  const empresas = document.querySelectorAll(".empresa");

  empresas.forEach(empresa => {
    const fechas = empresa.querySelectorAll(".puesto .fecha");
    let fechaMasAntigua = null;

    fechas.forEach(fechaEl => {
      const texto = fechaEl.textContent.trim();
      const fechaInicio = texto.split("–")[0].trim(); 

      if (!fechaMasAntigua) {
        fechaMasAntigua = fechaInicio;
      } else {
        const partesNueva = fechaInicio.replace(".", "").split(" ");
        const partesAntigua = fechaMasAntigua.replace(".", "").split(" ");

        const meses = { 
          "Ene":0,"Feb":1,"Mar":2,"Abr":3,"May":4,"Jun":5,
          "Jul":6,"Ago":7,"Sep":8,"Oct":9,"Nov":10,"Dic":11 
        };

        const mesNueva = meses[partesNueva[0]];
        const anioNueva = parseInt(partesNueva[1]);
        const mesAntigua = meses[partesAntigua[0]];
        const anioAntigua = parseInt(partesAntigua[1]);

        if (anioNueva < anioAntigua || (anioNueva === anioAntigua && mesNueva < mesAntigua)) {
          fechaMasAntigua = fechaInicio;
        }
      }
    });

    const tieneActualidad = Array.from(fechas).some(f => f.textContent.includes("Actualidad"));
    if (fechaMasAntigua && tieneActualidad) {
      const duracion = calcularDuracion(fechaMasAntigua);
      const empresaInfo = empresa.querySelector(".empresa-header p");
      if (empresaInfo) {
        const resto = empresaInfo.textContent.split("·").slice(1).join("·").trim();
        empresaInfo.textContent = `${duracion} · ${resto}`;
      }
    }
  });
});
