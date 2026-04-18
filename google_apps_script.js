function doPost(e) {
  try {
    var data = JSON.parse(e.postData.contents);
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // Preparar los datos básicos
    var timestamp = new Date();
    var name = data.name || "N/A";
    var email = data.email || "N/A";
    var phone = data.phone || "N/A";
    var country = data.country || "N/A";
    var city = data.city || "N/A";
    var runners = data.runnersCount || 0;
    var companions = data.companionsCount || 0;
    var rooms = data.rooms || 0;
    var nights = data.nights || 0;
    var races = (data.races && data.races.length > 0) ? data.races.join(", ") : "No races selected / Companion";
    var quoteText = data.quoteText || "Pending curation...";

    // Agregar fila a la hoja
    // Orden sugerido: Fecha, Nombre, Email, Teléfono, País, Ciudad, Corredores, Acompañantes, Habitaciones, Noches, Carreras, Cotización
    sheet.appendRow([
      timestamp, 
      name, 
      email, 
      phone, 
      country, 
      city, 
      runners, 
      companions, 
      rooms, 
      nights, 
      races, 
      quoteText
    ]);
    
    // Enviar correo mágico al cliente
    sendMagicEmail(email, name, quoteText);
    
    return ContentService.createTextOutput(JSON.stringify({ "result": "success" }))
      .setMimeType(ContentService.MimeType.JSON);
      
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ "result": "error", "error": error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function sendMagicEmail(to, name, quoteText) {
  var subject = "✨ Tu Itinerario Mágico: Disney Run | Prime Experience 2027";
  
  // Diseño de correo HTML elegante
  var htmlBody = `
    <div style="font-family: 'Georgia', serif; color: #1a1a1a; max-width: 600px; margin: 0 auto; padding: 40px; border: 1px solid #f0f0f0; border-radius: 24px;">
      <div style="text-align: center; margin-bottom: 30px;">
        <h1 style="color: #e30071; font-style: italic; font-weight: normal; margin-bottom: 10px;">Prime Experience</h1>
        <p style="text-transform: uppercase; letter-spacing: 4px; font-size: 10px; color: #666;">Disney Run 2027</p>
      </div>
      
      <p style="font-size: 16px; line-height: 1.6;">Hola, <strong>${name}</strong>.</p>
      
      <div style="background-color: #fcfcfc; padding: 30px; border-radius: 16px; margin: 30px 0; border-left: 4px solid #e30071; white-space: pre-wrap; line-height: 1.8;">
        ${quoteText}
      </div>
      
      <p style="font-size: 14px; color: #666; text-align: center; margin-top: 40px;">
        Este es un presupuesto preliminar basado en tus selecciones actuales.<br>
        Un curador de Prime se pondrá en contacto contigo pronto para los siguientes pasos.
      </p>
      
      <div style="text-align: center; margin-top: 40px; border-top: 1px solid #eee; padding-top: 20px;">
        <p style="font-size: 10px; color: #999; text-transform: uppercase;">Prime Experience Luxury Travel</p>
      </div>
    </div>
  `;
  
  MailApp.sendEmail({
    to: to,
    subject: subject,
    htmlBody: htmlBody
  });
}
