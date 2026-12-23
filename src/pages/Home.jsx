import img from "../assets/home.svg";
export default function Home() {
  return (
    <>
      <div className="HomeContainer">
        <div>
          <h1>
            My Shop <br />
            Trade Center
          </h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem
            itaque
            <br />
            nemo eum asperiores animi? Officia aperiam id quibusdam ipsam esse
            <br />
            minus, eveniet quis, animi rem aspernatur explicabo commodi ex cum!
            <br />
          </p>
          <button>Get Start</button>
        </div>

        <img src={img} alt="" />
      </div>
    </>
  );
}
