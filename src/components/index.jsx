import "./style.scss";


export const RoundedButton = ({ text,state, url, className, children }) => {
  return (
    <div className={className}>
      <div>{children && children}
      <a href={url}>{text}</a>
      </div>
      {state&&<small>{state}</small>}
    </div>
  );
};
