import a_arte_da_guerra from "./a-arte-da-guerra.json";
import a_carne from "./a-carne.json";
import a_carta_roubada from "./a-carta-roubada.json";
import a_cidade_e_as_serras from "./a-cidade-e-as-serras.json";
import a_divina_comedia from "./a-divina-comedia.json";
import a_escrava_isaura from "./a-escrava-isaura.json";
import a_gaivota from "./a-gaivota.json";
import a_guerra_dos_mundos from "./a-guerra-dos-mundos.json";
import a_ilha_do_tesouro from "./a-ilha-do-tesouro.json";
import a_lenda_do_cavaleiro_sem_cabeca from "./a-lenda-do-cavaleiro-sem-cabeca.json";
import a_maquina_do_tempo from "./a-maquina-do-tempo.json";
import a_metamorfose from "./a-metamorfose.json";
import a_moreninha from "./a-moreninha.json";
import a_morte_de_ivan_ilitch from "./a-morte-de-ivan-ilitch.json";
import a_queda_da_casa_de_usher from "./a-queda-da-casa-de-usher.json";
import a_volta_do_parafuso from "./a-volta-do-parafuso.json";
import alice_no_pais_das_maravilhas from "./alice-no-pais-das-maravilhas.json";
import almas_mortas from "./almas-mortas.json";
import anna_karenina from "./anna-karenina.json";
import as_viagens_de_gulliver from "./as-viagens-de-gulliver.json";
import carmilla from "./carmilla.json";
import casa_de_pensao from "./casa-de-pensao.json";
import crime_e_castigo from "./crime-e-castigo.json";
import dom_casmurro from "./dom-casmurro.json";
import dom_quixote from "./dom-quixote.json";
import dracula from "./dracula.json";
import eugene_onegin from "./eugene-onegin.json";
import fausto from "./fausto.json";
import frankenstein from "./frankenstein.json";
import guerra_e_paz from "./guerra-e-paz.json";
import helena from "./helena.json";
import iliada from "./iliada.json";
import inocencia from "./inocencia.json";
import iracema from "./iracema.json";
import ivanhoe from "./ivanhoe.json";
import jane_eyre from "./jane-eyre.json";
import luciola from "./luciola.json";
import madame_bovary from "./madame-bovary.json";
import meditacoes from "./meditacoes.json";
import memorias_de_um_sargento_de_milicias from "./memorias-de-um-sargento-de-milicias.json";
import memorias_do_subsolo from "./memorias-do-subsolo.json";
import memorias_postumas_bras_cubas from "./memorias-postumas-bras-cubas.json";
import moby_dick from "./moby-dick.json";
import noites_brancas from "./noites-brancas.json";
import o_ateneu from "./o-ateneu.json";
import o_cao_dos_baskerville from "./o-cao-dos-baskerville.json";
import o_capote from "./o-capote.json";
import o_conde_de_monte_cristo from "./o-conde-de-monte-cristo.json";
import o_corcunda_de_notre_dame from "./o-corcunda-de-notre-dame.json";
import o_cortico from "./o-cortico.json";
import o_crime_do_padre_amaro from "./o-crime-do-padre-amaro.json";
import o_guarani from "./o-guarani.json";
import o_horla from "./o-horla.json";
import o_idiota from "./o-idiota.json";
import o_livro_da_selva from "./o-livro-da-selva.json";
import o_magico_de_oz from "./o-magico-de-oz.json";
import o_medico_e_o_monstro from "./o-medico-e-o-monstro.json";
import o_morro_dos_ventos_uivantes from "./o-morro-dos-ventos-uivantes.json";
import o_mulato from "./o-mulato.json";
import o_primo_basilio from "./o-primo-basilio.json";
import o_principe from "./o-principe.json";
import o_retrato_de_dorian_gray from "./o-retrato-de-dorian-gray.json";
import o_seminarista from "./o-seminarista.json";
import o_ultimo_dos_moicanos from "./o-ultimo-dos-moicanos.json";
import odisseia from "./odisseia.json";
import orgulho_e_preconceito from "./orgulho-e-preconceito.json";
import os_irmaos_karamazov from "./os-irmaos-karamazov.json";
import os_lusiadas from "./os-lusiadas.json";
import os_maias from "./os-maias.json";
import os_miseraveis from "./os-miseraveis.json";
import os_sertoes from "./os-sertoes.json";
import os_tres_mosqueteiros from "./os-tres-mosqueteiros.json";
import pais_e_filhos from "./pais-e-filhos.json";
import peter_pan from "./peter-pan.json";
import quincas_borba from "./quincas-borba.json";
import ressurreicao from "./ressurreicao.json";
import robinson_crusoe from "./robinson-crusoe.json";
import senhora from "./senhora.json";
import sherlock_holmes from "./sherlock-holmes.json";
import tess from "./tess.json";
import triste_fim_de_policarpo_quaresma from "./triste-fim-de-policarpo-quaresma.json";
import um_heroi_do_nosso_tempo from "./um-heroi-do-nosso-tempo.json";
import viagem_ao_centro_da_terra from "./viagem-ao-centro-da-terra.json";
import vinte_mil_leguas_submarinas from "./vinte-mil-leguas-submarinas.json";

import type { SummaryBlock } from "../types";
type S = { slug: string; title: string; author: string; summary: SummaryBlock[] };
export const summaries: Record<string, S> = {
  "a-arte-da-guerra": a_arte_da_guerra,
  "a-carne": a_carne,
  "a-carta-roubada": a_carta_roubada,
  "a-cidade-e-as-serras": a_cidade_e_as_serras,
  "a-divina-comedia": a_divina_comedia,
  "a-escrava-isaura": a_escrava_isaura,
  "a-gaivota": a_gaivota,
  "a-guerra-dos-mundos": a_guerra_dos_mundos,
  "a-ilha-do-tesouro": a_ilha_do_tesouro,
  "a-lenda-do-cavaleiro-sem-cabeca": a_lenda_do_cavaleiro_sem_cabeca,
  "a-maquina-do-tempo": a_maquina_do_tempo,
  "a-metamorfose": a_metamorfose,
  "a-moreninha": a_moreninha,
  "a-morte-de-ivan-ilitch": a_morte_de_ivan_ilitch,
  "a-queda-da-casa-de-usher": a_queda_da_casa_de_usher,
  "a-volta-do-parafuso": a_volta_do_parafuso,
  "alice-no-pais-das-maravilhas": alice_no_pais_das_maravilhas,
  "almas-mortas": almas_mortas,
  "anna-karenina": anna_karenina,
  "as-viagens-de-gulliver": as_viagens_de_gulliver,
  "carmilla": carmilla,
  "casa-de-pensao": casa_de_pensao,
  "crime-e-castigo": crime_e_castigo,
  "dom-casmurro": dom_casmurro,
  "dom-quixote": dom_quixote,
  "dracula": dracula,
  "eugene-onegin": eugene_onegin,
  "fausto": fausto,
  "frankenstein": frankenstein,
  "guerra-e-paz": guerra_e_paz,
  "helena": helena,
  "iliada": iliada,
  "inocencia": inocencia,
  "iracema": iracema,
  "ivanhoe": ivanhoe,
  "jane-eyre": jane_eyre,
  "luciola": luciola,
  "madame-bovary": madame_bovary,
  "meditacoes": meditacoes,
  "memorias-de-um-sargento-de-milicias": memorias_de_um_sargento_de_milicias,
  "memorias-do-subsolo": memorias_do_subsolo,
  "memorias-postumas-bras-cubas": memorias_postumas_bras_cubas,
  "moby-dick": moby_dick,
  "noites-brancas": noites_brancas,
  "o-ateneu": o_ateneu,
  "o-cao-dos-baskerville": o_cao_dos_baskerville,
  "o-capote": o_capote,
  "o-conde-de-monte-cristo": o_conde_de_monte_cristo,
  "o-corcunda-de-notre-dame": o_corcunda_de_notre_dame,
  "o-cortico": o_cortico,
  "o-crime-do-padre-amaro": o_crime_do_padre_amaro,
  "o-guarani": o_guarani,
  "o-horla": o_horla,
  "o-idiota": o_idiota,
  "o-livro-da-selva": o_livro_da_selva,
  "o-magico-de-oz": o_magico_de_oz,
  "o-medico-e-o-monstro": o_medico_e_o_monstro,
  "o-morro-dos-ventos-uivantes": o_morro_dos_ventos_uivantes,
  "o-mulato": o_mulato,
  "o-primo-basilio": o_primo_basilio,
  "o-principe": o_principe,
  "o-retrato-de-dorian-gray": o_retrato_de_dorian_gray,
  "o-seminarista": o_seminarista,
  "o-ultimo-dos-moicanos": o_ultimo_dos_moicanos,
  "odisseia": odisseia,
  "orgulho-e-preconceito": orgulho_e_preconceito,
  "os-irmaos-karamazov": os_irmaos_karamazov,
  "os-lusiadas": os_lusiadas,
  "os-maias": os_maias,
  "os-miseraveis": os_miseraveis,
  "os-sertoes": os_sertoes,
  "os-tres-mosqueteiros": os_tres_mosqueteiros,
  "pais-e-filhos": pais_e_filhos,
  "peter-pan": peter_pan,
  "quincas-borba": quincas_borba,
  "ressurreicao": ressurreicao,
  "robinson-crusoe": robinson_crusoe,
  "senhora": senhora,
  "sherlock-holmes": sherlock_holmes,
  "tess": tess,
  "triste-fim-de-policarpo-quaresma": triste_fim_de_policarpo_quaresma,
  "um-heroi-do-nosso-tempo": um_heroi_do_nosso_tempo,
  "viagem-ao-centro-da-terra": viagem_ao_centro_da_terra,
  "vinte-mil-leguas-submarinas": vinte_mil_leguas_submarinas,
};
