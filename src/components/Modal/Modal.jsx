import styles from "./Modal.module.css"
import {createPortal} from "react-dom";
import {useRef, useEffect} from "react";
export default function Modal({children, ...props}) {
  const dialog = useRef(null)
  useEffect(()=>{
    if (props.open) {
      dialog.current.showModal()
    } else dialog.current.close()
  }, [props.open])

  return createPortal(
    <dialog ref={dialog} className={styles}>{children}</dialog>,
    document.getElementById('modal')
  )
}