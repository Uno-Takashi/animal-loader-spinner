import type { RED_RUNNER_ROACH_INFO } from "../../insects/red-runner-roach.js";
import type { SpeciesTranslations } from "../speciesTexts.js";

export const redRunnerRoach: SpeciesTranslations<typeof RED_RUNNER_ROACH_INFO> = {
  "zh-CN": {
    name: "樱桃红蟑螂",
    behaviors: {
      walk: { name: "四处爬行", description: "用长长的触角探着前方，靠六条腿四处爬行。" },
      "antenna-search": {
        name: "触角探索",
        description: "停下脚步，摆动两根长触角，探索身体前方的空间。",
      },
    },
    morphs: { male: "雄虫", female: "雌虫", nymph: "若虫" },
  },
  ko: {
    name: "투르키스탄바퀴(레드런너)",
    behaviors: {
      walk: {
        name: "걸어 다니기",
        description: "긴 더듬이로 앞을 더듬으며 여섯 다리로 걸어 다닌다.",
      },
      "antenna-search": {
        name: "더듬이로 살피기",
        description: "멈춰 서서 긴 더듬이 두 개를 움직여 몸 앞의 공간을 살핀다.",
      },
    },
    morphs: { male: "수컷", female: "암컷", nymph: "약충" },
  },
  es: {
    name: "Cucaracha de Turquestán (red runner)",
    behaviors: {
      walk: {
        name: "Caminar de un lado a otro",
        description:
          "Camina de un lado a otro con sus seis patas, tanteando con sus largas antenas.",
      },
      "antenna-search": {
        name: "Exploración con las antenas",
        description:
          "Se queda quieta y explora el espacio que tiene delante con sus dos largas antenas.",
      },
    },
    morphs: { male: "Macho", female: "Hembra", nymph: "Ninfa" },
  },
  fr: {
    name: "Blatte du Turkestan (red runner)",
    behaviors: {
      walk: {
        name: "Se promener",
        description: "Se promène sur ses six pattes en tâtant le chemin de ses longues antennes.",
      },
      "antenna-search": {
        name: "Exploration avec les antennes",
        description: "S’arrête et explore l’espace devant elle avec ses deux longues antennes.",
      },
    },
    morphs: { male: "Mâle", female: "Femelle", nymph: "Nymphe" },
  },
  de: {
    name: "Schokoschabe (Red Runner)",
    behaviors: {
      walk: {
        name: "Umherlaufen",
        description:
          "Läuft auf ihren sechs Beinen umher und ertastet mit den langen Fühlern den Weg vor sich.",
      },
      "antenna-search": {
        name: "Tasten mit den Fühlern",
        description: "Bleibt stehen und sucht mit den beiden langen Fühlern den Raum vor sich ab.",
      },
    },
    morphs: { male: "Männchen", female: "Weibchen", nymph: "Nymphe" },
  },
  "pt-BR": {
    name: "Barata-do-turquestão (red runner)",
    behaviors: {
      walk: {
        name: "Andar de um lado para o outro",
        description:
          "Anda de um lado para o outro com as seis patas, tateando o caminho com as longas antenas.",
      },
      "antenna-search": {
        name: "Busca com as antenas",
        description: "Fica parada e explora o espaço à sua frente com as duas longas antenas.",
      },
    },
    morphs: { male: "Macho", female: "Fêmea", nymph: "Ninfa" },
  },
};
