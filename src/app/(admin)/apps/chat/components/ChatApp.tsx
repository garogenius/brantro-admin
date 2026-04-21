"use client";
import { useChatContext } from "@/context/useChatContext";
import { UserType } from "@/types/data";
import React, { useEffect, useState } from "react";
import { Col, Offcanvas } from "react-bootstrap";
import ChatLeftSidebar from "./ChatLeftSidebar";
import ChatArea from "./ChatArea";

const fetchUsers = async () => {};

const ChatApp = () => {
  const [selectedUser, setSelectedUser] = useState<UserType>();
  const [users, setUsers] = useState<UserType[]>();
  const { chatList } = useChatContext();

  useEffect(() => {
    const fetchInitial = async () => {};
    fetchInitial();
  }, []);

  return (
    <>
      <Col xxl={3}>
        {users && selectedUser && (
          <>
            <Offcanvas
              show={chatList.open}
              onHide={chatList.toggle}
              className="offcanvas-xxl offcanvas-start h-100"
              tabIndex={-1}
              id="Contactoffcanvas"
              aria-labelledby="ContactoffcanvasLabel"
            >
              <ChatLeftSidebar users={users} selectedUser={selectedUser} onUserSelect={function (value: UserType): void {
                throw new Error("Function not implemented.");
              } } />
            </Offcanvas>
            <div className="d-none d-xxl-block">
              <ChatLeftSidebar users={users} selectedUser={selectedUser} onUserSelect={function (value: UserType): void {
                throw new Error("Function not implemented.");
              } } />
            </div>
          </>
        )}
      </Col>
      <Col xxl={9}>
        {selectedUser && <ChatArea selectedUser={selectedUser} />}
      </Col>
    </>
  );
};

export default ChatApp;
