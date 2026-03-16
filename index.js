import { ALLATLISTA } from "./adat.js";
import {
  atlageletkor,
  rendezesEsemenykezelo,
  szuresEsemenykezelo,
} from "./fuggvenyek.js";
import { kartyakMegjelenit } from "./kartyak.js";

kartyakMegjelenit(ALLATLISTA);
rendezesEsemenykezelo(ALLATLISTA);
szuresEsemenykezelo(ALLATLISTA);
atlageletkor(ALLATLISTA);
