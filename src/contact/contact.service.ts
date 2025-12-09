// import { Injectable, OnModuleInit } from '@nestjs/common';
// import { CreateContactDto } from './dto/create-contact.dto';
// import { ConfigService } from '@nestjs/config';
// import * as nodemailer from 'nodemailer';
// import { Transporter } from 'nodemailer';

// @Injectable()
// export class ContactService implements OnModuleInit {
//   private transporter: Transporter;

//   constructor(private configService: ConfigService) {}

//   onModuleInit() {
//     try {
//       console.log(
//         'EMAIL_SERVICE:',
//         this.configService.get<string>('EMAIL_SERVICE'),
//       );
//       console.log('EMAIL_USER:', this.configService.get<string>('EMAIL_USER'));
//       console.log('EMAIL_PASS:', this.configService.get<string>('EMAIL_PASS'));

//       this.transporter = nodemailer.createTransport({
//         service: this.configService.get<string>('EMAIL_SERVICE'),
//         auth: {
//           user: this.configService.get<string>('EMAIL_USER'),
//           pass: this.configService.get<string>('EMAIL_PASS'),
//         },
//       });
//     } catch (error) {
//       console.error('Error creating transporter:', error);
//     }
//   }

//   private generateEmailTemplate(createContactDto: CreateContactDto): string {
//     const date = new Date();
//     const dateStr = date.toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//     });
//     const timeStr = date.toLocaleTimeString('en-US', {
//       hour: '2-digit',
//       minute: '2-digit',
//     });

//     const primaryColor = '#1e3a8a'; // Deep Navy Blue for professionalism
//     const accentColor = '#3b82f6'; // Light Blue for action items
//     const backgroundColor = '#f3f4f6'; // Lightest Gray
//     const cardColor = '#ffffff';
//     const textColor = '#374151'; // Dark Slate Gray

//     // The template uses robust tables and inline styles, with a mobile-friendly media query for optimization.
//     return `
//       <!DOCTYPE html>
//       <html lang="en">
//       <head>
//         <meta charset="UTF-8">
//         <meta name="viewport" content="width=device-width, initial-scale=1.0">
//         <title>High-Priority Contact Alert</title>
//         <style>
//           /* Global reset and basic styles for email compatibility */
//           body {
//             font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
//             margin: 0;
//             padding: 0;
//             background-color: ${backgroundColor};
//             color: ${textColor};
//           }
//           a {
//             text-decoration: none;
//             color: ${accentColor};
//           }
//           /* Responsive adjustments */
//           @media screen and (max-width: 600px) {
//             .content-padding {
//               padding: 20px !important;
//             }
//             .header-text {
//               font-size: 18px !important;
//             }
//             .info-row td {
//               display: block !important;
//               padding: 5px 0 5px 0 !important;
//             }
//           }
//         </style>
//       </head>
//       <body>
//         <!-- Outer Table: Full width background -->
//         <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: ${backgroundColor};">
//           <tr>
//             <td align="center" style="padding: 40px 15px;">
              
//               <!-- Inner Table: Content container (The Card) -->
//               <table align="center" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: ${cardColor}; max-width: 600px; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);">
                
//                 <!-- Header Section: With Accent Bar -->
//                 <tr>
//                   <td height="6" style="background-color: ${primaryColor}; font-size: 1px; line-height: 1px;">&nbsp;</td>
//                 </tr>
//                 <tr>
//                   <td class="content-padding" style="padding: 30px 40px; background-color: ${cardColor}; border-bottom: 1px solid #e5e7eb;">
//                     <h1 class="header-text" style="font-size: 24px; font-weight: 700; color: ${primaryColor}; margin: 0 0 5px 0;">
//                       Urgent Contact Notification
//                     </h1>
//                     <p style="font-size: 13px; color: #9ca3af; margin: 0;">
//                       Received: ${dateStr} at ${timeStr}
//                     </p>
//                   </td>
//                 </tr>
                
//                 <!-- Main Content Body -->
//                 <tr>
//                   <td class="content-padding" style="padding: 40px;">
                    
//                     <!-- Sender Information Table -->
//                     <table width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom: 30px; background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px;">
//                       <tr>
//                         <td colspan="2" style="font-size: 14px; padding: 12px 15px; background-color: #e5e7eb; color: ${textColor}; font-weight: 600; border-radius: 8px 8px 0 0;">
//                             Sender Details
//                         </td>
//                       </tr>
//                       <tr class="info-row">
//                         <td width="100" style="padding: 10px 15px; font-size: 14px; color: #6b7280; font-weight: 500;">
//                           Name:
//                         </td>
//                         <td style="padding: 10px 15px; font-size: 14px; color: ${textColor}; font-weight: 600;">
//                           ${createContactDto.name}
//                         </td>
//                       </tr>
//                       <tr class="info-row">
//                         <td width="100" style="padding: 10px 15px; font-size: 14px; color: #6b7280; font-weight: 500;">
//                           Email:
//                         </td>
//                         <td style="padding: 10px 15px; font-size: 14px; color: ${textColor}; font-weight: 600;">
//                           <a href="mailto:${createContactDto.email}" style="color: ${accentColor}; text-decoration: none;">
//                             ${createContactDto.email}
//                           </a>
//                         </td>
//                       </tr>
//                     </table>

//                     <!-- Subject -->
//                     <h3 style="font-family: Arial, sans-serif; font-size: 18px; color: ${primaryColor}; margin: 0 0 15px 0; font-weight: 700;">
//                       Subject: ${createContactDto.subject}
//                     </h3>

//                     <!-- Message Body Container -->
//                     <div style="font-family: Arial, sans-serif; font-size: 15px; line-height: 1.7; color: ${textColor}; padding: 25px; border-left: 5px solid ${accentColor}; background-color: ${backgroundColor}; border-radius: 8px; white-space: pre-wrap; margin-bottom: 30px;">
//                       ${createContactDto.message}
//                     </div>
//                   </td>
//                 </tr>
                
//                 <!-- Action Button & Footer -->
//                 <tr>
//                   <td align="center" style="padding: 20px 40px; background-color: #f9fafb; border-top: 1px solid #e5e7eb; border-radius: 0 0 12px 12px;">
//                      <a href="mailto:${createContactDto.email}?subject=Re: ${encodeURIComponent(createContactDto.subject)}" 
//                         style="display: inline-block; background-color: ${accentColor}; color: #ffffff; text-decoration: none; padding: 12px 28px; border-radius: 6px; font-family: Arial, sans-serif; font-size: 15px; font-weight: 700; text-align: center; box-shadow: 0 4px 6px -1px rgba(59, 130, 246, 0.3);">
//                         &#x2709; Reply to ${createContactDto.name.split(' ')[0]} Now
//                      </a>
//                      <p style="font-size: 11px; color: #9ca3af; margin: 15px 0 0 0;">
//                        Powered by your website contact system.
//                      </p>
//                   </td>
//                 </tr>
//               </table>
//               <!-- End of Content Container -->
//             </td>
//           </tr>
//         </table>
//       </body>
//       </html>
//     `;
//   }

//   async create(createContactDto: CreateContactDto) {
//     const from = this.configService.get<string>('EMAIL_USER');
//     const adminTo = this.configService.get<string>('EMAIL_TO');

//     if (!from) throw new Error('EMAIL_USER missing');
//     if (!adminTo) throw new Error('EMAIL_TO missing');

//     try {
//       const emailHtml = this.generateEmailTemplate(createContactDto);
      
//       const adminMail = await this.transporter.sendMail({
//         from: `"Contact" <${from}>`,
//         to: adminTo,
//         subject: `Message: ${createContactDto.subject}`,
//         html: emailHtml,
//         replyTo: createContactDto.email,
//         headers: {
//           'X-Priority': '3',
//           'Importance': 'Normal'
//         }
//       });

//       console.log('Admin mail sent: %s', adminMail.messageId);
//     } catch (error) {
//       console.error('Error sending admin email:', error);
//       throw error;
//     }

//     return {
//       message: 'Your message has been sent successfully!',
//     };
//   }
// }

















import { Injectable, OnModuleInit } from '@nestjs/common';
import { CreateContactDto } from './dto/create-contact.dto';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import { Transporter } from 'nodemailer';

@Injectable()
export class ContactService implements OnModuleInit {
  private transporter: Transporter;

  constructor(private configService: ConfigService) {}

  onModuleInit() {
    try {
      this.transporter = nodemailer.createTransport({
        service: this.configService.get<string>('EMAIL_SERVICE'),
        auth: {
          user: this.configService.get<string>('EMAIL_USER'),
          pass: this.configService.get<string>('EMAIL_PASS'),
        },
      });
    } catch (error) {
      console.error('Error creating transporter:', error);
    }
  }

  private generateEmailTemplate(dto: CreateContactDto): string {
    const primary = '#1e3a8a';
    const accent = '#3b82f6';
    const card = '#ffffff';
    const bg = '#f3f4f6';
    const text = '#374151';

    const date = new Date();
    const dateStr = date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const timeStr = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });

    const messageFormatted = dto.message.replace(/\n/g, '<br>');

    return `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width" />
    <title>Contact Message</title>
  </head>
  <body style="margin:0; padding:0; background:${bg};">

    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${bg}; padding:30px 0;">
      <tr>
        <td align="center">

          <div style="max-width:600px; border-radius:12px; overflow:hidden; box-shadow:0 4px 14px rgba(0,0,0,0.15); background:${card};">

            <!-- TOP BAR -->
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td style="height:8px; background:${primary};"></td>
              </tr>
            </table>

            <!-- HEADER -->
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${card}; padding:30px 25px; border-bottom:1px solid #e5e7eb;">
              <tr>
                <td style="font-size:22px; font-weight:700; color:${primary};">
                  New Contact Inquiry
                </td>
              </tr>
              <tr>
                <td style="font-size:13px; color:#9ca3af; padding-top:5px;">
                  Received: ${dateStr} at ${timeStr}
                </td>
              </tr>
            </table>

            <!-- BODY -->
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="padding:25px 25px 10px 25px; background:${card};">

              <!-- Sender Info -->
              <tr>
                <td style="padding-bottom:20px;">
                  <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f9fafb; border:1px solid #e5e7eb; border-radius:8px;">
                    <tr>
                      <td colspan="2" style="background:#e5e7eb; padding:10px 15px; font-size:14px; font-weight:600; color:${text};">
                        Sender Details
                      </td>
                    </tr>

                    <tr>
                      <td style="padding:10px 15px; width:90px; font-size:14px; color:#6b7280; font-weight:500;">
                        Name:
                      </td>
                      <td style="padding:10px 15px; font-size:14px; font-weight:600; color:${text};">
                        ${dto.name}
                      </td>
                    </tr>

                    <tr>
                      <td style="padding:10px 15px; font-size:14px; color:#6b7280; font-weight:500;">
                        Email:
                      </td>
                      <td style="padding:10px 15px;">
                        <a href="mailto:${dto.email}" style="color:${accent}; font-size:14px; font-weight:600; text-decoration:none;">
                          ${dto.email}
                        </a>
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

              <!-- Subject -->
              <tr>
                <td style="font-size:18px; color:${primary}; font-weight:700; padding-bottom:15px;">
                  Subject: ${dto.subject}
                </td>
              </tr>

              <!-- MESSAGE BOX -->
              <tr>
                <td>
                  <table width="100%" cellpadding="0" cellspacing="0" border="0">
                    <tr>
                      <td width="5" style="background:${accent};"></td>
                      <td style="background:${bg}; padding:20px; border-radius:6px; font-size:15px; line-height:1.6; color:${text};">
                        ${messageFormatted}
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>

            </table>

            <!-- FOOTER WITH BUTTON -->
            <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f9fafb; padding:25px; border-top:1px solid #e5e7eb;">
              <tr>
                <td align="center">

                  <!--[if mso]>
                  <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="mailto:${dto.email}?subject=Re: ${dto.subject}" 
                  style="height:42px; v-text-anchor:middle; width:260px;" arcsize="10%" fillcolor="${accent}">
                    <w:anchorlock/>
                    <center style="color:#ffffff; font-size:15px; font-weight:700;">Reply to ${dto.name}</center>
                  </v:roundrect>
                  <![endif]-->

                  <!--[if !mso]><!-- -->
                  <a href="mailto:${dto.email}?subject=Re: ${dto.subject}"
                    style="background:${accent}; color:#fff; padding:12px 28px; border-radius:6px; display:inline-block; font-size:15px; font-weight:700; text-decoration:none;">
                    Reply to ${dto.name}
                  </a>
                  <!--<![endif]-->

                  <p style="margin-top:15px; font-size:11px; color:#9ca3af;">
                    Powered by your website contact form.
                  </p>
                </td>
              </tr>
            </table>

          </div>

        </td>
      </tr>
    </table>

  </body>
</html>
`;
  }

  async create(dto: CreateContactDto) {
    const from = this.configService.get<string>('EMAIL_USER');
    const adminTo = this.configService.get<string>('EMAIL_TO');

    if (!from) throw new Error('EMAIL_USER missing');
    if (!adminTo) throw new Error('EMAIL_TO missing');

    const html = this.generateEmailTemplate(dto);

    try {
      const sent = await this.transporter.sendMail({
        from: `"Contact" <${from}>`,
        to: adminTo,
        subject: `Message: ${dto.subject}`,
        html,
        replyTo: dto.email,
      });

      console.log('Mail sent:', sent.messageId);
    } catch (err) {
      console.error('Email sending error:', err);
      throw err;
    }

    return {
      message: 'Your message has been sent successfully!',
    };
  }
}



