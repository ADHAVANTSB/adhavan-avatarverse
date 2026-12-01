import { MdArrowOutward } from "react-icons/md";

interface Props {
  image: string;
  alt: string;
  link?: string;
  active?: boolean;
  priority?: boolean;
}

const WorkImage = ({ image, alt, link, active = true, priority = false }: Props) => {
  const content = (
    <>
      {link && (
        <span className="work-link" aria-hidden="true">
          <MdArrowOutward />
        </span>
      )}
      <img
        src={image}
        alt={alt}
        width={1200}
        height={800}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
      />
    </>
  );

  return (
    <div className="work-image">
      {link ? (
        <a
          className="work-image-in"
          href={link}
          target="_blank"
          rel="noreferrer"
          tabIndex={active ? 0 : -1}
          aria-label={`Open ${alt.replace(" preview", "")} on GitHub`}
          data-cursor="disable"
        >
          {content}
        </a>
      ) : (
        <div className="work-image-in" data-cursor="disable">
          {content}
        </div>
      )}
    </div>
  );
};

export default WorkImage;
