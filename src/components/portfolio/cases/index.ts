import { amigopet } from "./amigopet";
import { anthroLab } from "./anthro-lab";
import { bazarz } from "./bazarz";
import { bdkHub } from "./bdk-hub";
import { bdkPaddock } from "./bdk-paddock";
import { elooContracheques } from "./eloo-contracheques";
import { elooOffices } from "./eloo-offices";
import { agenda } from "./eloo-offices-agenda";
import { elooPericias } from "./eloo-pericias-site";
import { extratorAutos } from "./extrator-autos";
import { honorarioCerto } from "./honorario-certo";
import { imediato } from "./imediato";
import { medidasPessoais } from "./medidas-pessoais";
import { nutriAdelaine } from "./nutri-adelaine";
import { pdvFiscal } from "./pdv-fiscal";
import { profiletty } from "./profiletty";
import { saldin } from "./saldin";
import { spotifyWidget } from "./spotify-widget";
import { transcritor } from "./transcritor";
import type { Case } from "./types";

export const cases: Record<string, Case> = {
	saldin,
	"nutri-adelaine": nutriAdelaine,
	"eloo-offices": elooOffices,
	"eloo-offices-agenda": agenda,
	"eloo-pericias-site": elooPericias,
	"anthro-lab": anthroLab,
	imediato,
	transcritor,
	"mvp-honorarios": honorarioCerto,
	"medidas-pessoais": medidasPessoais,
	"spotify-widget": spotifyWidget,
	"extrator-autos": extratorAutos,
	"eloo-contracheques": elooContracheques,
	amigopet,
	bazarz,
	"bdk-paddock": bdkPaddock,
	profiletty,
	"pdv-fiscal": pdvFiscal,
	"bdk-hub": bdkHub,
};
