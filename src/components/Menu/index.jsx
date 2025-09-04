import { ReactComponent as DottedMenu } from "../../assets/images/dotted-menu.svg";
import React, {
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
    createContext
} from "react";


import "./menu.scss";
import { AppsPopup } from "../AppsPopup";
import { AccountPopup } from "../../containers/AccountPopup";

const Menu = () => {
    return (
        <nav className="menu">
            <ul>
                <MenuItem text="Gmail" itemType="text" link="#" />
                <MenuItem text="Images" itemType="text" link="#" />
                <MenuItem
                    itemType="dotted"
                    link="#"
                    haspopup={true}
                    popupText="Google apps"
                >
                    <AppsPopup />
                </MenuItem>
                <MenuItem
                    itemType="img"
                    itemData={{
                        src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABHNCSVQICAgIfAhkiAAAAF96VFh0UmF3IHByb2ZpbGUgdHlwZSBBUFAxAAAImeNKT81LLcpMVigoyk/LzEnlUgADYxMuE0sTS6NEAwMDCwMIMDQwMDYEkkZAtjlUKNEABZgamFmaGZsZmgMxiM8FAEi2FMk61EMyAAACfklEQVRYhe2Uv0sjQRiGn52ZrGFdMYiCIEgKSZFCtslfkEKwELRRrNLZihZC/gobSxurFGphbWUpNjaLYhHEsOghq2aTrGb2xxXnrSdyVx2XK/LCFMM737zPfHyMUavVvgGjQMq/l1bv4dYAwgG0YDAvzyQGGT4EGAIMAYYAXwC01oMDeH5+plqt4vt+Zvq+T7fbpd1ufynsdru8vb0RBAGdTocoijIvSRLiOP607/V6AKRpSpIkmScdx6mHYWiurq5SqVQolUpcXFzQbrfZ29tjenqalZUVGo0GQgiklHiex9bWFlNTUywtLVGpVEjTlKurK7TWFItFJicnabVaaK0pFAqsr69zenpKoVBgZmaGl5cXDMNIFJAVTUxMIKUkiiKUUrRaLYrFIouLizQaDXK5HCcnJ2xvbzMyMsLZ2RmO4+C6Ls1mk52dHV5fX7m5ueHp6YmNjQ3SNMX3fZRS1Ot1Li8vKZVK7O/vY1kW6te2pmmKUgqtNVJKpJTc3t6yubmJlJKjoyOWl5dpNpvEcYxpmniex9zcHIeHh9zf3wNwd3fH7OwsYRjiuu6PIKUwDIOHhwfy+TxKqY8ZsG2b3d1dTNPk4OAA27aRUhIEAY+Pj5TLZc7Pz6lWq9TrdYQQmKbJ/Pw8vu9zfX3N2toaURThui7lcpler4fneTiOg23bCCFwXZfx8fEsHMCo1WodYDSOYyzLIggCTNPMBk0pRRzHKKWIogjLsgjD8OMCw0AIQZqmWQfjOCaKIhYWFhgbG+P4+BiAXC6XDeV7hs4AfhpC/L2vod/vkyQJ+Xz+d0f0pxn4m+FA1sk/6f/6CYcAQ4AhwBBgEFKAfl+DUP87nCIU3QG4+4IAAAAASUVORK5CYII=",
                    }}
                    haspopup={true}
                    popupText="Google Account: kodknight  
(kodknight.fs@gmail.com)"
                >
                    <AccountPopup />
                </MenuItem>
            </ul>
        </nav>
    );
};
export const PopupContext=createContext({})

const MenuItem = ({
    text,
    link,
    haspopup,
    popupText,
    itemType,
    itemData,
    children,
}) => {
    const [isPopupVisible, setPopupVisible] = useState(false);
    const [istooltipVisible, settooltipVisible] = useState(false);
    const popupRef = useRef()

  const onCloseClick=(clickEvent)=>{
    clickEvent.stopPropagation();
    console.log("clicked")
    setPopupVisible(false);
  }

    const onBodyClick = (clickEvent) => {
        // clickEvent.stopPropagation();

        if (popupRef.current && !popupRef.current.contains(clickEvent.target) && popupRef.current !== clickEvent.target) {
            setPopupVisible(false);
            //   console.log(popupRef.current.contains(clickEvent.target),popupRef.current!==clickEvent.target)

              }
        }
        useEffect(() => {
            console.log("NE??")
            if (haspopup && isPopupVisible) {
                document.body.addEventListener("mousedown", onBodyClick)
                return () => {
                    document.body.removeEventListener("mousedown", onBodyClick);
                }
            }
        }, [isPopupVisible]);
        return (
            <li
                aria-haspopup={haspopup}
                aria-description={popupText}
                onClick={
                    children
                        ? () => {
                            setPopupVisible(true);
                            settooltipVisible(false);
                        }
                        : null
                }
            >
                {itemType === "text" && <a href={link}>{text}</a>}
                {itemType === "dotted" && (
                    <DottedMenu
                        onMouseOver={() => haspopup && settooltipVisible(true)}
                        onMouseOut={() => haspopup && settooltipVisible(false)}
                    />
                )}
                {itemType === "img" && (
                    <img
                        onMouseOver={() => haspopup && settooltipVisible(true)}
                        onMouseOut={() => haspopup && settooltipVisible(false)}
                        src={itemData.src}
                        alt=""
                    />
                )}
                {istooltipVisible && (
                    <ItemTooltip
                        title={popupText.split(":")[0]}
                        desc={popupText.split(":")[1]}
                    />
                )}
                {isPopupVisible && <PopupContext value={onCloseClick}>{
                React.cloneElement(children, { ref: popupRef})
                }</PopupContext>}
            </li>
        );
    };

    const ItemTooltip = ({ title, desc }) => {
        const ref = useRef(null);

        useLayoutEffect(() => {
            ref.current.style.transform = "translateY(.5em)";
        });
        return (
            <div className="menu_hover_popup" ref={ref}>
                <p>{title}</p>
                {desc && (
                    <pre>
                        <p>{desc}</p>
                    </pre>
                )}
                
            </div>
        );
    };

    export default Menu