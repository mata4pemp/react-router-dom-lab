import { Link } from "react-router-dom";

function MailboxList({ mailboxes }) {
  return (
    <div>
      {mailboxes.map((mailbox) => (
        <Link key={mailbox._id} to={`/mailboxes/${mailbox._id}`}>
          <p>Boxholder: {mailbox.boxOwner}</p>
          <p>Box Size: {mailbox.boxSize}</p>
        </Link>
      ))}
    </div>
  );
}

export default MailboxList;
