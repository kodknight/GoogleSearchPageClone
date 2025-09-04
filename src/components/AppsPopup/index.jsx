import React, {   useState,useEffect,useRef, useLayoutEffect } from "react";
import appsImage from "../../assets/images/apps.png";
import { RoundedButton } from "..";
  import "./style.css";


export const AppsPopup = ({ref, title, desc }) => {
  const [dragAndDrop, setDragAndDrop] = useState(() => ({}));

  const [primaryApps, setPrimaryApps] = useState([
    { imageIndex: 0, position: 0, name: "Google Web Store" },
    { imageIndex: 2, position: 1, name: "Sheets" },
    { imageIndex: 3, position: 2, name: "Shopping" },
    { imageIndex: 7, position: 3, name: "Search" },
    { imageIndex: 8, position: 4, name: "Docs" },
    { imageIndex: 11, position: 5, name: "Meets" },
    { imageIndex: 12, position: 6, name: "Photos" },
  ]);
  const [secondaryApps, setSecondaryApps] = useState([
    { imageIndex: 13, position: 0, name: "Google One" },
    { imageIndex: 15, position: 1, name: "Calendar" },
    { imageIndex: 18, position: 2, name: "Contacts" },
    { imageIndex: 25, position: 3, name: "Drive" },
    { imageIndex: 46, position: 4, name: "Gemini" },
  ]);

  const primaryAppsDivRef = useRef(null);
  const secondaryAppsDivRef = useRef(null);

  const onDropped = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragAndDrop((prev) => ({
      ...prev,
      target: -1,
      isTargetPrimary: e.currentTarget.className === "primary_apps",
    }));
    e.currentTarget.style.borderLeft = "none";
    e.currentTarget.style.opacity = "1";
  };

  const onDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.style.opacity = ".5";
  };
  const onDragLeave = (e) => {
    e.preventDefault();
    e.currentTarget.style.opacity = "1";
  };

  useLayoutEffect(() => {
    ref.current.style.transform = "translateY(.5em)";
  });
  useEffect(() => {
    primaryAppsDivRef.current.addEventListener("dragover", onDragOver);
    primaryAppsDivRef.current.addEventListener("dragleave", onDragLeave);
    primaryAppsDivRef.current.addEventListener("drop", onDropped);

    secondaryAppsDivRef.current.addEventListener("dragover", onDragOver);
    secondaryAppsDivRef.current.addEventListener("dragleave", onDragLeave);
    secondaryAppsDivRef.current.addEventListener("drop", onDropped);
    return () => {
      if (primaryAppsDivRef.current) {
        primaryAppsDivRef.current.removeEventListener("dragover", onDragOver);
        primaryAppsDivRef.current.removeEventListener("dragleave", onDragLeave);
        primaryAppsDivRef.current.removeEventListener("drop", onDropped);
      }
      if (secondaryAppsDivRef.current) {
        secondaryAppsDivRef.current.removeEventListener("dragover", onDragOver);
        secondaryAppsDivRef.current.removeEventListener(
          "dragleave",
          onDragLeave
        );
        secondaryAppsDivRef.current.removeEventListener("drop", onDropped);
      }
    };
  }, []);
  useEffect(() => {
    if (dragAndDrop.target) {
      const updated = dragAndDrop.isDraggedPrimary
        ? [...primaryApps]
        : [...secondaryApps];
      const [movedItem] = updated.splice(dragAndDrop.dragged, 1);
      if (dragAndDrop.isDraggedPrimary == dragAndDrop.isTargetPrimary) {
        if (dragAndDrop.target !== -1) {
          updated.splice(dragAndDrop.target, 0, movedItem);
        } else {
          updated.push(movedItem);
        }

        if (dragAndDrop.isDraggedPrimary) {
          setPrimaryApps(updated);
        } else {
          setSecondaryApps(updated);
        }
      } else {
        const targetList = dragAndDrop.isTargetPrimary
          ? [...primaryApps]
          : [...secondaryApps];
        if (dragAndDrop.target !== -1) {
          targetList.splice(dragAndDrop.target, 0, movedItem);
        } else {
          targetList.push(movedItem);
        }
        dragAndDrop.isDraggedPrimary
          ? setPrimaryApps(updated)
          : setSecondaryApps(updated);
        dragAndDrop.isTargetPrimary
          ? setPrimaryApps(targetList)
          : setSecondaryApps(targetList);
      }

      setDragAndDrop(() => ({}));
    }
  }, [dragAndDrop]);
  return (
    <div className="menu_item_popup_wrapper" ref={ref}>
      <div className="menu_item_popup">
        <div className="apps">
        <div className="primary_apps" ref={primaryAppsDivRef}>
          {primaryApps.map((app, index) => (
            <AppsPopupItem
              key={index}
              id={index}
              isPrimary={true}
              dragAndDrop={dragAndDrop}
              setDragAndDrop={setDragAndDrop}
              {...app}
            />
          ))}
        </div>
        <div className="secondary_apps" ref={secondaryAppsDivRef}>
          {secondaryApps.map((app, index) => (
            <AppsPopupItem
              key={index}
              id={index}
              isPrimary={false}
              dragAndDrop={dragAndDrop}
              setDragAndDrop={setDragAndDrop}
              {...app}
            />
          ))}
        </div>
        </div>
        <div className="more_info">
          <RoundedButton text="More" url="#" className="rounded_tr_buttons" />
        </div>
      </div>
    </div>
  );
};

const AppsPopupItem = ({ id, imageIndex, isPrimary, name, setDragAndDrop }) => {
  const [isNameHovered, setNameHovered] = useState(false);
  const itemRef = useRef();

  const onDragEnd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    e.currentTarget.style.opacity = "1";
  };

  const onDragStart = (e) => {
    itemRef.current = e.currentTarget;
    setDragAndDrop((prev) => ({
      ...prev,
      dragged: e.currentTarget.id,
      isDraggedPrimary: isPrimary,
    }));

    e.currentTarget.style.opacity = "0.1";
  };
  const onDropped = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragAndDrop((prev) => ({
      ...prev,
      target: e.currentTarget.id,
      isTargetPrimary: isPrimary,
    }));
    e.currentTarget.style.borderLeft = "none";
    e.currentTarget.style.opacity = "1";
    e.currentTarget.parentNode.style.opacity = "1";
  };

  const onDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.style.borderLeft = "2px solid white";
    e.currentTarget.style.opacity = "1";
    e.currentTarget.parentNode.style.opacity = "1";
  };
  const onDragLeave = (e) => {
    e.preventDefault();
    e.currentTarget.style.borderLeft = "none";
  };

  useEffect(() => {
    itemRef.current.addEventListener("dragstart", onDragStart);
    itemRef.current.addEventListener("dragend", onDragEnd);

    itemRef.current.addEventListener("dragover", onDragOver);
    itemRef.current.addEventListener("dragleave", onDragLeave);

    itemRef.current.addEventListener("drop", onDropped);

    return () => {
      if (itemRef.current) {
        itemRef.current.removeEventListener("dragstart", onDragStart);
        itemRef.current.removeEventListener("dragstart", onDragEnd);

        itemRef.current.removeEventListener("drop", onDropped);
        itemRef.current.removeEventListener("dragover", onDragOver);
        itemRef.current.removeEventListener("dragleave", onDragLeave);
      }
    };
  }, []);
  return (
    <div
      id={id}
      ref={itemRef}
      className="menu_item_popup_item"
      draggable={true}
      style={{ zIndex: imageIndex }}
      onMouseOver={() => setNameHovered(true)}
      onMouseLeave={() => setNameHovered(false)}
    >
      <span
        className="menu_item_popup_item_image"
        style={{
          backgroundImage: `url(${appsImage})`,
          backgroundPositionY: `calc(-113.8/2*${imageIndex}*1px)`,
        }}
      />
      <span className="menu_item_popup_item_name">
        {name.length <= 7 || isNameHovered || name.split(" ").length === 1
          ? name
          : name.substring(0, 7) + " ..."}
      </span>
    </div>
  );
};
