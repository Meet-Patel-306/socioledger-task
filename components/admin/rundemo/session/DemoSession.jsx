"use client";
import { useState } from "react";
import { useEffect } from "react";

export default function DemoSession({ sessionRef }) {
  const [sessionEle, setSessionEle] = useState([]);

  useEffect(() => {
    async function getSessionEle() {
      try {
        const res = await fetch("/api/session");
        if (!res.ok) {
          console.log("Res error in /api/session");
          return;
        }
        const data = await res.json();
        setSessionEle(data.sessionData);
        console.log("API Data:", data.sessionData);
      } catch (error) {
        console.error("Error fetching session:", error);
      }
    }
    getSessionEle();
  }, [sessionRef]);

  useEffect(() => {
    console.log("Updated sessionEle:", sessionEle);
  }, [sessionEle]);
  useEffect(() => {
    // Runs once after the initial render (mount)
    console.log("Component mounted");
    return () => {
      // Optional: Runs when the component unmounts
      console.log("Component unmounted");
    };
  }, []);
  return (
    <>
      <div className="grid grid-cols-4 grid-rows-4 gap-2">
        {sessionEle.flatMap((sess) =>
          sess.element.map((ele, index) => (
            <div
              key={ele._id || index}
              style={{
                gridColumnStart: ele.colstart,
                gridColumnEnd: ele.colend,
                gridRowStart: ele.rowstart,
                gridRowEnd: ele.rowend,
                backgroundColor: ele.bgcolor,
              }}
            >
              <p
                style={{
                  fontWeight: ele.textbold,
                  fontSize: ele.textsize,
                  color: ele.textcolor,
                }}
              >
                {ele.text}
              </p>
            </div>
          )),
        )}
      </div>
      {/* <div className="grid grid-cols-4 grid-rows-4">
        {sessionEle &&
          sessionEle.map((sess, index) => {
            const elements = sess.element;
            // return <p>{sess.name}</p>;
            console.log(elements)
            elements.map((ele) => {
              return (
                <div
                  key={ele._id || index}
                  className={`col-start-${ele.colstart} col-end-${ele.colend} row-start-${ele.rowstart} row-end-${ele.colend} bg-[${ele.bgcolor}]`}
                >
                  <p
                    className={`text-${ele.textbold} text-[${ele.textsize}] text-[${ele.textcolor}]`}
                  >
                    ${ele.text}
                  </p>
                </div>
              );
            });

            elements.map((ele, index) => {
              if (ele.istext) {
            return (
              <div
                key={ele._id || index}
                className={`col-start-${ele.colstart} col-end-${ele.colend} row-start-${ele.rowstart} row-end-${ele.colend} bg-[${ele.bgcolor}]`}
              >
                <p
                  className={`text-${ele.textbold} text-[${ele.textsize}] text-[${ele.textcolor}]`}
                >
                  ${ele.text}
                </p>
              </div>
            );
              } else {
                return (
                  <div
                    key={ele._id || index}
                    className={`col-start-${ele.colstart} col-end-${ele.colend} row-start-${ele.rowstart} row-end-${ele.colend} bg-[${ele.bgcolor}]`}
                  >
                    <img src={ele.imageurl} />
                  </div>
                );
              }
            });
          })}
      </div> */}
    </>
  );
}
