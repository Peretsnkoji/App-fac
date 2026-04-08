export default function TicketView({ sale, cart, clientName }) {
    if (!sale && !cart?.length) {
      return <div className="ticket">Aucun ticket à afficher</div>;
    }
  
    const items = sale?.items || cart || [];
    const total = sale?.total || items.reduce((sum, item) => sum + (item.line_total || item.price * item.quantity), 0);
  
    return (
      <div className="ticket" id="ticketArea">
        <h3>Ticket de caisse</h3>
        <p>Client : {sale?.client_name || clientName || "Client comptoir"}</p>
        <p>Date : {sale?.created_at || new Date().toLocaleString()}</p>
        <hr />
        {items.map((item, index) => (
          <div key={item.id || index}>
            {item.product_name} - {item.quantity} x {item.unit_price || item.price} = {item.line_total || (item.quantity * (item.unit_price || item.price))} FC
          </div>
        ))}
        <hr />
        <strong>Total : {total} FC</strong>
        {sale && (
          <>
            <p>Statut DGI : {sale.dgi_status || "pending"}</p>
            <p>N° facture DGI : {sale.dgi_invoice_number || "-"}</p>
            <p>Code vérification : {sale.dgi_verification_code || "-"}</p>
          </>
        )}
      </div>
    );
  }  