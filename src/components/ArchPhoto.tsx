// Arched photo window used in inner page headers (styled in theme.css).
function ArchPhoto({ image }: { image: string }) {
  return (
    <div className="arch-photo" aria-hidden="true">
      <img src={`${import.meta.env.BASE_URL}portfolio/${image}.jpg`} alt="" />
    </div>
  );
}

export default ArchPhoto;
