import { toast } from "react-toastify";

export default class notify {
  position: string;
  autoClose: number;
  hideProgressBar: boolean;
  closeOnClick: boolean;
  pauseOnHover: boolean;
  draggable: boolean;
  progress: number | undefined;

  // Constructor para inicializar las propiedades
  constructor(
    position: string = "top-right",
    autoClose: number = 3000,
    hideProgressBar: boolean = false,
    closeOnClick: boolean = true,
    pauseOnHover: boolean = true,
    draggable: boolean = true,
    progress: number | undefined = undefined,
  ) {
    this.position = position;
    this.autoClose = autoClose;
    this.hideProgressBar = hideProgressBar;
    this.closeOnClick = closeOnClick;
    this.pauseOnHover = pauseOnHover;
    this.draggable = draggable;
    this.progress = progress;
  }

  showToastSucces(mensaje: string) {
    toast.success(mensaje, {
      position: "top-right",
      autoClose: this.autoClose,
      hideProgressBar: this.hideProgressBar,
      closeOnClick: this.closeOnClick,
      pauseOnHover: this.pauseOnHover,
      draggable: this.draggable,
      progress: this.progress,
    });
  }

  showToastError(mensaje: string) {
    toast.error(mensaje, {
      position: "top-right",
      autoClose: this.autoClose,
      hideProgressBar: this.hideProgressBar,
      closeOnClick: this.closeOnClick,
      pauseOnHover: this.pauseOnHover,
      draggable: this.draggable,
      progress: this.progress,
    });
  }
}
