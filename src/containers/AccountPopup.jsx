import { useLayoutEffect } from "react";
import {
  ButtonGroup,
  PopupHeader,
  PopupTitle,
} from "../components/AccountPopup";
import { MdOutlineHistory,MdOutlineAdd,MdOutlineLogout,MdOutlineAutoDelete,MdOutlineCollectionsBookmark,MdOutlineManageSearch,MdOutlineHandshake,MdOutlineLanguage,MdOutlineSettings,MdOutlineHelpOutline } from "react-icons/md";

import profileImage from "../assets/images/profile.png";
import { RoundedButton } from "../components";
import translations from "../i18n/translations";

export const AccountPopup = ({ref, title, desc }) => {
  const wrapperRef = ref
  const localTranslations = translations["en"]["account_popup"];
  useLayoutEffect(() => {
    wrapperRef.current.style.transform = "translateY(.5em)";
  });


  return (
    <div id="account_wrapper" className="menu_item_popup_wrapper" ref={wrapperRef}>
        <PopupTitle text="kodknight.fs@gmail.com" />
      <section>
      <PopupHeader text="Hi, Kodknight" profileImage={profileImage} />
      <ButtonGroup direction="horizontal">
        <RoundedButton
          text={localTranslations.add_account}
          className="middle_rounded_buttons"
        >
          <MdOutlineAdd />
        </RoundedButton>
        <RoundedButton
          text={localTranslations.sign_out}
          className="bottom_rounded_buttons"
        >
          <MdOutlineLogout />
        </RoundedButton>
      </ButtonGroup>


      <span className="settings_title">{localTranslations.more_settings_title}</span>
      <ButtonGroup>
        <RoundedButton
          text={localTranslations.search_history}
          state="saving"
          className="middle_rounded_buttons"
        >
          <MdOutlineHistory />
        </RoundedButton>
        <RoundedButton
          text={localTranslations.delete_last}
          className="middle_rounded_buttons"
        >
          <MdOutlineAutoDelete />
        </RoundedButton>
      </ButtonGroup>
      <ButtonGroup>
        <RoundedButton
          text={localTranslations.saves_and_collection}
          className="middle_rounded_buttons"
        >
          <MdOutlineCollectionsBookmark />
        </RoundedButton>
      </ButtonGroup>
      <ButtonGroup>
        <RoundedButton
          text={localTranslations.search_personalization}
          className="middle_rounded_buttons"
        >
          <MdOutlineManageSearch />
        </RoundedButton>
        <RoundedButton
          text={localTranslations.safe_search}
          className="bottom_rounded_buttons"
        >
          <MdOutlineHandshake />
        </RoundedButton>
        <RoundedButton
          text={localTranslations.language}
          className="bottom_rounded_buttons"
        >
          <MdOutlineLanguage />
        </RoundedButton>
        <ButtonGroup direction="horizontal" isChild={true}>
          <RoundedButton
            text={localTranslations.more_settings}
            className="bottom_rounded_buttons"
          >
          <MdOutlineSettings />
        </RoundedButton>
          <RoundedButton
            text={localTranslations.help}
            className="bottom_rounded_buttons"
          >
          <MdOutlineHelpOutline />
        </RoundedButton>
        </ButtonGroup>
      </ButtonGroup>
      <footer>
      <button>
        Privacy
      </button>
       .
      <button>
        Privacy
      </button>
    </footer>
      </section>

    
    </div>
  );
};
