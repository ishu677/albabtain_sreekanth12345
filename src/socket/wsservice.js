import SocketIOClient from "socket.io-client";
import io from "socket.io-client";
//import getEnv from "../hooks/getEnv";
//const env = "http://albabtainauto.com:4001";
const env = "http://13.234.187.136:2000";

class WSService {
  initializeSocket = (userToken) => {
    try {
      //console.log("initializing socket", userToken);
      if (!userToken) {
        // console.log("Skipping socket initialization.", "userToken not found");
        return;
      }
      const socket = io("env");
      debugger;
      this.socket = SocketIOClient(env);
      debugger;
      this.socket.on("connect", () => {
        debugger;
        console.log("---socket---", this.socket);
        debugger;
        // alert("connected");
        //debugger;
        this.socket.emit(
          "connectuser",
          {
            id: userToken.id,
            type: "customer",
            firebase_token: "none",
          },
          (data) => {
            //  console.log("===== socket connected =====", data);
          }
        );
      });
      this.socket.on("disconnect", () => {
        console.log("socket disconnected");
      });

      this.socket.on("connect_error", (err) => {
        //console.log('socket connection error: ', err);
        // console.log("socket connection error: ", JSON.stringify(err));
      });

      this.socket.on("error", (err) => {
        // console.log('socket error: ', err);
        // console.log("socket error: ", JSON.stringify(err));
      });
    } catch (error) {
      console.log("initialize token error: ", error);
    }
  };

  emit(event, data = {}, acknowldge) {
    this.socket.emit(event, data, acknowldge);
  }
  on(event, cb) {
    if (this.socket) {
      this.socket.on(event, cb);
    }
  }
  removeListener(listenerName) {
    this.socket.removeListener(listenerName);
  }
  sendMessage(event, data = {}, acknowldge) {
    this.socket.emit(event, data, acknowldge);
  }
  messageFromServer(event, cb) {
    this.socket.on(event, cb);
  }
}

const socketServices = new WSService();

export default socketServices;
