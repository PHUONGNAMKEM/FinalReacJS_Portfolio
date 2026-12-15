import { ImgHTMLAttributes, useState } from "react";

interface IProps extends ImgHTMLAttributes<HTMLImageElement> {
    /** Tried in order until one loads. Nothing is shown when they all fail */
    sources: string[];
    alt: string;
}

const Photo = ({ sources, alt, ...rest }: IProps) => {
    const [index, setIndex] = useState(0);

    if (index >= sources.length) return null;

    return <img {...rest} key={sources[index]} src={sources[index]} alt={alt} onError={() => setIndex(index + 1)} />
}

export default Photo;
