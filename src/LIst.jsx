import React from "react";

export default function List ({data}) {
    return (
        <div>
            {data.map((contact) => {
                return (
                    <div>
                        <div>
                            <h5>Nama : {contact.Nama}</h5>
                        </div>
                        <p>NPM : {contact.NPM}</p>
                    </div>
                );
            })}
        </div>
    );
}