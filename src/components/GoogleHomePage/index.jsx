import { ReactComponent as SearchLoopIcon } from "../../assets/images/search.svg";
import { ReactComponent as MicICon } from "../../assets/images/mic.svg";
import { ReactComponent as CameraIcon } from "../../assets/images/camera.svg";
import { ReactComponent as LogoIcon } from "../../assets/images/logo.svg";
import { MdAccessTime } from "react-icons/md";


import {
  useActionState,
  useEffect,
  useRef,
} from "react";
import searchBarAction from "../../actions/searchBarAction";
import "./home_page.scss";

const Button = ({ onClick, children }) => (
  <button onClick={onClick}>{children}</button>
);

const SearchBar = ({ defaultValue }) => {
  const footerRef=useRef()
  const searchBarRef=useRef()

  const onSearchClick = (clickEvent) => {
    console.log(clickEvent.target.textContent);
  };
  const onFeelingLuckyClick = (clickEvent) => {
    console.log(clickEvent.target.textContent);
  };
  const onSearchBarFocus=(focusEvent)=>{
    focusEvent.preventDefault()
    focusEvent.stopPropagation()

    searchBarRef.current.classList.add("focus");
    document.body.addEventListener("mousedown",onBodyClick)
    footerRef.current.style.top=searchBarRef.current.getBoundingClientRect().bottom
  }
  const onBodyClick=(clickEvent)=>{
      if(!searchBarRef.current.contains(clickEvent.target)&&searchBarRef.current!==clickEvent.target){
          searchBarRef.current.classList.remove("focus");

      }
    }
  useEffect(()=>{
    return ()=>{
      document.body.removeEventListener("mousedown",onBodyClick);
    }   
  },[]);

  return (<div ref={searchBarRef} className="search_bar">
    <header>
      <SearchLoopIcon />
      <input type="text" onFocus={onSearchBarFocus} defaultValue={defaultValue} />
      <MicICon title="Search by Voice" />
      <CameraIcon title="Search by Image" />
    </header>
    <div className="sep" />

    <footer ref={footerRef} >
      <ul>
        <li><MdAccessTime />hello 1</li>
        <li><MdAccessTime />hello 1</li>
        <li><MdAccessTime />hello 1</li>
        <li><MdAccessTime />hello 1</li>

      </ul>
      <div className="search_actions">
          <Button onClick={onSearchClick}>Google Search</Button>
          <Button onClick={onFeelingLuckyClick}>I'm feeling lucky</Button>
      </div>
    </footer>

  </div>
)}

const SearchBarForm = () => {
  const [] = useActionState();

  return (
    <form className="search" action={searchBarAction}>
      <div className="search_header">
        <LogoIcon />
        <SearchBar />
        
      </div>
      <div className="search_footer">
        Google offered in:{" "}
        <a href="?lang=fr" hrefLang="fr">
          Français
        </a>{" "}
        <a href="?lang=ar" hrefLang="ar">
          العربية
        </a>
      </div>
    </form>
  );
};


const Footer = () => {
  return (
    <div className="footer">
      <div className="footer_location">Location</div>
      <hr />
      <div className="footer_info">
        <ul>
          <li>
            <a href="#">About</a>
          </li>
          <li>
            <a href="#">Advertising</a>
          </li>
          <li>
            <a href="#">Business</a>
          </li>{" "}
          <li>
            <a href="#">How search works</a>
          </li>
        </ul>
        <ul>
          <li>
            <a href="#">Privacy</a>
          </li>
          <li>
            <a href="#">Terms</a>
          </li>
          <li>
            <a href="#">Settings</a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export {
  SearchBar,
  Button,
  SearchBarForm,
  Footer,
};
