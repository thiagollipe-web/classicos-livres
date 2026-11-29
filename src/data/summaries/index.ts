import a_arte_da_guerra from "./a-arte-da-guerra.json";
import a_metamorfose from "./a-metamorfose.json";
import a_moreninha from "./a-moreninha.json";
import alice_no_pais_das_maravilhas from "./alice-no-pais-das-maravilhas.json";
import crime_e_castigo from "./crime-e-castigo.json";
import dom_casmurro from "./dom-casmurro.json";
import dracula from "./dracula.json";
import frankenstein from "./frankenstein.json";
import iliada from "./iliada.json";
import iracema from "./iracema.json";
import meditacoes from "./meditacoes.json";
import memorias_postumas_bras_cubas from "./memorias-postumas-bras-cubas.json";
import moby_dick from "./moby-dick.json";
import o_cortico from "./o-cortico.json";
import o_crime_do_padre_amaro from "./o-crime-do-padre-amaro.json";
import o_guarani from "./o-guarani.json";
import o_primo_basilio from "./o-primo-basilio.json";
import o_principe from "./o-principe.json";
import o_retrato_de_dorian_gray from "./o-retrato-de-dorian-gray.json";
import odisseia from "./odisseia.json";
import orgulho_e_preconceito from "./orgulho-e-preconceito.json";
import os_maias from "./os-maias.json";
import sherlock_holmes from "./sherlock-holmes.json";
import triste_fim_de_policarpo_quaresma from "./triste-fim-de-policarpo-quaresma.json";

import type { SummaryBlock } from "../types";
type S = { slug: string; title: string; author: string; summary: SummaryBlock[] };
export const summaries: Record<string, S> = {
  "a-arte-da-guerra": a_arte_da_guerra,
  "a-metamorfose": a_metamorfose,
  "a-moreninha": a_moreninha,
  "alice-no-pais-das-maravilhas": alice_no_pais_das_maravilhas,
  "crime-e-castigo": crime_e_castigo,
  "dom-casmurro": dom_casmurro,
  "dracula": dracula,
  "frankenstein": frankenstein,
  "iliada": iliada,
  "iracema": iracema,
  "meditacoes": meditacoes,
  "memorias-postumas-bras-cubas": memorias_postumas_bras_cubas,
  "moby-dick": moby_dick,
  "o-cortico": o_cortico,
  "o-crime-do-padre-amaro": o_crime_do_padre_amaro,
  "o-guarani": o_guarani,
  "o-primo-basilio": o_primo_basilio,
  "o-principe": o_principe,
  "o-retrato-de-dorian-gray": o_retrato_de_dorian_gray,
  "odisseia": odisseia,
  "orgulho-e-preconceito": orgulho_e_preconceito,
  "os-maias": os_maias,
  "sherlock-holmes": sherlock_holmes,
  "triste-fim-de-policarpo-quaresma": triste_fim_de_policarpo_quaresma,
};
