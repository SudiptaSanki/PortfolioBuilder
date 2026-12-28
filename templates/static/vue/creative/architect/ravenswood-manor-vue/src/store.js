// Tiny reactive store shared by the stage, header, dialogs and sections.
import { reactive } from 'vue'

export const store = reactive({
  room: 0, // target room chosen in the header
  activeRoom: 0, // room the camera currently inhabits
  mode: 'lantern', // 'lantern' | 'moonlit'
  hover: null, // clue id hovered in the 3D hall
  hoverPt: null, // projected screen point of the hovered artifact
  ready: false,
  moving: false,
  ctxLost: false,
  fallback: false,
  clueOpen: null, // clue id shown in the ledger <dialog>
  dossierOpen: null, // dossier id shown in the record <dialog>
  openClue(id) {
    this.clueOpen = id
    this.dossierOpen = null
  },
  closeClue() {
    this.clueOpen = null
  },
  openDossier(id) {
    this.dossierOpen = id
    this.clueOpen = null
  },
  closeDossier() {
    this.dossierOpen = null
  },
  chooseRoom(i) {
    this.room = i
  },
  toggleMode() {
    this.mode = this.mode === 'lantern' ? 'moonlit' : 'lantern'
  },
})
