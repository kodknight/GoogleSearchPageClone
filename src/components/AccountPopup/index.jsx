import React, { Suspense, useContext, useEffect} from "react";
import { RoundedButton } from "..";
import { ReactComponent as CloseIcon } from "../../assets/images/close.svg";

import "./style.scss";
import { PopupContext } from "../Menu";


export const PopupTitle = ({ text ,setVisible}) => {
  const onCloseClick=useContext(PopupContext);

  return <header className="account_popup_title">
    <h5>{text}</h5><CloseIcon title="Close" className="close_icon" onClick={onCloseClick}/>
  </header>;
};

export const PopupHeader = ({ text, profileImage }) => {
  return <div className="popup_header">
    <Suspense>
      <img className="popup_header-profile" src={profileImage} alt="" />
      <h2>{text}</h2>
      <RoundedButton text="Manage your Google Account" className="rounded_tr_buttons" />

    </Suspense>
  </div>;
};

export const ToggledIcon = () => {
  return <div></div>;

}

export const ButtonGroup = ({ children ,direction="vertical",isChild=false,parentIndex}) => {
      const childrensLen=React.Children.count(children)
      const mappedChildren=React.Children.map(children, (child, childIndex) => {
    // You can modify or wrap each child here
    let className="rounded_buttons"
    if (childrensLen>1){
    if (direction=="horizontal"){
      if (childIndex===0){
        className=isChild?parentIndex===0?"left_top_rounded_buttons":"left_bottom_rounded_buttons":"left_rounded_buttons"
      }else if (childIndex==childrensLen-1){
        className=isChild?parentIndex===0?"right_top_rounded_buttons":"right_bottom_rounded_buttons":"right_rounded_buttons"
      }else{
        className="middle_rounded_buttons"
      }
    }else if (direction=="vertical"){
      if (childIndex===0){
        className="upper_rounded_buttons"
      }else if (childIndex==childrensLen-1){
        className="bottom_rounded_buttons"
      }else{
        className="middle_rounded_buttons"
      }
    }
    }
    return React.cloneElement(child, { key: childIndex,className:className });
  })
      return (
    <div className={`button_group ${direction}`}>{mappedChildren}</div>)

}

