import CountUp from "react-countup";
import VisibilitySensor from "react-visibility-sensor";

function AnimatedCounter({ count }) {
  return (
    <CountUp end={count} redraw>
      {({ countUpRef, start }) => (
        <VisibilitySensor onChange={start} delayedCall>
          <span className="dlab-title counter" ref={countUpRef}>
            count
          </span>
        </VisibilitySensor>
      )}
    </CountUp>
  );
}

export default AnimatedCounter;
