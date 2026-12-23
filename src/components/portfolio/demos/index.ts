import type { ComponentType } from "react";
import { Receipt } from "../Receipt";
import { BookRoom } from "./book-room";
import { BookVisit } from "./book-visit";
import { CaseQueue } from "./case-queue";
import { CheckSheet } from "./check-sheet";
import { FeeCalculator } from "./fee-calculator";
import { FolderCheck } from "./folder-check";
import { MemoryWatch } from "./memory-watch";
import { OrderFlow } from "./order-flow";
import { PetCart } from "./pet-cart";
import { RaceTimes } from "./race-times";
import { ReviewAudio } from "./review-audio";
import { ServiceGuide } from "./service-guide";
import { SizeCode } from "./size-code";
import { SpaceFinder } from "./space-finder";
import { SplitBill } from "./split-bill";
import { TermCard } from "./term-card";
import { WatchRoom } from "./watch-room";
import { WidgetStudio } from "./widget-studio";
import "./sims.css";

/** The simulation inside each project page, by slug. */
export const demos: Record<string, ComponentType> = {
	"bdk-hub": WatchRoom,
	saldin: SplitBill,
	"nutri-adelaine": BookVisit,
	"eloo-offices": SpaceFinder,
	"eloo-offices-agenda": BookRoom,
	"eloo-pericias-site": ServiceGuide,
	"anthro-lab": CheckSheet,
	imediato: MemoryWatch,
	transcritor: ReviewAudio,
	"mvp-honorarios": FeeCalculator,
	"medidas-pessoais": SizeCode,
	"spotify-widget": WidgetStudio,
	"extrator-autos": CaseQueue,
	"eloo-contracheques": FolderCheck,
	amigopet: PetCart,
	bazarz: OrderFlow,
	"bdk-paddock": RaceTimes,
	profiletty: TermCard,
	"pdv-fiscal": Receipt,
};
