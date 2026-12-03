import test from "node:test"; import assert from "node:assert/strict";
import { INDICADORES, formatarValor } from "../src/dominio.ts";
test("há 3 indicadores fictícios e exatamente um em atenção",()=>{
  assert.equal(INDICADORES.length,3);
  assert.equal(INDICADORES.filter((indicador)=>indicador.situacao==="atencao").length,1);
});
test("formatação preserva símbolos e espaça estudantes",()=>{ assert.equal(formatarValor(88,"%"),"88%"); assert.equal(formatarValor(7,"estudantes"),"7 estudantes"); });
