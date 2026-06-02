import { useState } from "react";
import { AiOutlineLike, AiFillLike } from "react-icons/ai";

interface Props {
  onClick: () => void;
}

const Like = ({ onClick }: Props) => {
  const [status, setStatus] = useState(false);

  const toggle = () => {
    setStatus(!status);
    onClick();
  };

  if (status) return <AiFillLike onClick={toggle} color="#4f88e3" size="40" />;

  return <AiOutlineLike onClick={toggle} color="#4f88e3" size="40" />;
};

export default Like;
