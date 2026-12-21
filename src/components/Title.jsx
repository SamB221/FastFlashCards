import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Title = ({ title, back }) => {
  const navigate = useNavigate();
    return (
        <div className="flex gap-2.5 px-12 pt-5 text-ink max-sm:px-4">
            {back ? <Link className="hover:text-brand" aria-label="Go back" to={'..'} onClick={(e) => {
                e.preventDefault();
                navigate(-1);
              }}><h1>&lt;</h1></Link>: <></>}
            <h1>
                {title}
            </h1>
        </div>
    );
};

export default Title;