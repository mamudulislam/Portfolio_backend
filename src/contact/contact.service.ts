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
      console.log(
        'EMAIL_SERVICE:',
        this.configService.get<string>('EMAIL_SERVICE'),
      );
      console.log('EMAIL_USER:', this.configService.get<string>('EMAIL_USER'));
      console.log('EMAIL_PASS:', this.configService.get<string>('EMAIL_PASS'));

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

  private generateEmailTemplate(createContactDto: CreateContactDto): string {
    const date = new Date();
    const dateStr = date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const timeStr = date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    // Professional corporate color palette
    const primaryColor = '#1a365d'; // Deep Navy Blue
    const secondaryColor = '#2d3748'; // Charcoal Gray
    const accentColor = '#3182ce'; // Corporate Blue
    const backgroundColor = '#f7fafc'; // Light Gray
    const cardColor = '#ffffff'; // White
    const borderColor = '#e2e8f0'; // Light Border
    const textPrimary = '#2d3748'; // Dark Gray
    const textSecondary = '#718096'; // Medium Gray
    const successColor = '#38a169'; // Green

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>New Contact Form Submission | ${createContactDto.subject}</title>
        <style>
          /* Reset styles for email compatibility */
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            padding: 0;
            background-color: ${backgroundColor};
            color: ${textPrimary};
            line-height: 1.6;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }
          table {
            border-spacing: 0;
            width: 100%;
          }
          img {
            border: 0;
            max-width: 100%;
          }
          a {
            color: ${accentColor};
            text-decoration: none;
          }
          
          /* Responsive design */
          @media only screen and (max-width: 600px) {
            .container {
              width: 100% !important;
              padding: 20px !important;
            }
            .content {
              padding: 20px !important;
            }
            .header {
              padding: 20px !important;
            }
            .footer {
              padding: 20px !important;
            }
            .logo-container {
              text-align: center !important;
            }
            .info-grid td {
              display: block !important;
              width: 100% !important;
              padding: 8px 0 !important;
              border-bottom: 1px solid ${borderColor};
            }
            .info-grid tr:last-child td {
              border-bottom: none !important;
            }
            .action-button {
              display: block !important;
              width: 100% !important;
              text-align: center !important;
            }
            .message-container {
              padding: 20px !important;
            }
          }
          
          /* Mobile-first styles */
          .mobile-hide {
            display: none;
          }
          
          @media only screen and (min-width: 600px) {
            .mobile-show {
              display: none;
            }
          }
        </style>
      </head>
      <body>
        <!-- Main Container -->
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: ${backgroundColor}; padding: 40px 15px;">
          <tr>
            <td align="center">
              
              <!-- Email Card -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: ${cardColor}; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.1); border: 1px solid ${borderColor};">
                
                <!-- Header with Logo -->
                <tr>
                  <td class="header" style="padding: 40px 40px 30px 40px; background: linear-gradient(135deg, ${primaryColor} 0%, #2c5282 100%);">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td class="logo-container" style="text-align: left;">
                          <!-- Replace with your logo URL -->
                          <div style="color: #ffffff; font-size: 24px; font-weight: 700; letter-spacing: 0.5px;">
                            <span style="border: 2px solid #ffffff; padding: 8px 16px; border-radius: 4px; display: inline-block;">CORP</span>
                            <span style="margin-left: 10px;">Business Solutions</span>
                          </div>
                        </td>
                        <td class="mobile-hide" style="text-align: right; color: #a0aec0; font-size: 12px; font-weight: 500;">
                          ${dateStr}<br>${timeStr}
                        </td>
                      </tr>
                    </table>
                    <div style="border-top: 2px solid rgba(255, 255, 255, 0.2); margin-top: 25px; padding-top: 20px;">
                      <h1 style="color: #ffffff; font-size: 28px; font-weight: 600; margin: 0 0 10px 0; letter-spacing: 0.3px;">New Contact Form Submission</h1>
                      <p style="color: #cbd5e0; font-size: 16px; margin: 0; font-weight: 400;">Priority: <span style="background-color: rgba(255, 255, 255, 0.2); padding: 2px 12px; border-radius: 12px; font-size: 13px; font-weight: 500;">Standard</span></p>
                    </div>
                  </td>
                </tr>
                
                <!-- Mobile timestamp -->
                <tr class="mobile-show">
                  <td style="background-color: #edf2f7; padding: 15px 40px; text-align: center; color: ${textSecondary}; font-size: 13px; font-weight: 500;">
                    Received: ${dateStr} at ${timeStr}
                  </td>
                </tr>
                
                <!-- Content Area -->
                <tr>
                  <td class="content" style="padding: 40px;">
                    
                    <!-- Subject Card -->
                    <div style="background-color: #f0f9ff; border-left: 4px solid ${accentColor}; padding: 20px; margin-bottom: 30px; border-radius: 4px;">
                      <h2 style="color: ${primaryColor}; font-size: 18px; font-weight: 600; margin: 0 0 5px 0;">Subject</h2>
                      <p style="color: ${textPrimary}; font-size: 16px; margin: 0; font-weight: 500;">${createContactDto.subject}</p>
                    </div>
                    
                    <!-- Contact Information -->
                    <div style="margin-bottom: 30px;">
                      <h3 style="color: ${primaryColor}; font-size: 16px; font-weight: 600; margin: 0 0 20px 0; text-transform: uppercase; letter-spacing: 1px;">
                        <span style="background-color: ${primaryColor}; color: white; padding: 5px 10px; border-radius: 3px;">Sender Information</span>
                      </h3>
                      
                      <table role="presentation" class="info-grid" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #f8fafc; border-radius: 6px; overflow: hidden; border: 1px solid ${borderColor};">
                        <tr>
                          <td style="padding: 15px 20px; color: ${textSecondary}; font-size: 14px; font-weight: 500; border-right: 1px solid ${borderColor}; width: 120px;">
                            <strong>Full Name</strong>
                          </td>
                          <td style="padding: 15px 20px; color: ${textPrimary}; font-size: 15px; font-weight: 600;">
                            ${createContactDto.name}
                          </td>
                        </tr>
                        <tr style="background-color: #ffffff;">
                          <td style="padding: 15px 20px; color: ${textSecondary}; font-size: 14px; font-weight: 500; border-right: 1px solid ${borderColor};">
                            <strong>Email Address</strong>
                          </td>
                          <td style="padding: 15px 20px;">
                            <a href="mailto:${createContactDto.email}" style="color: ${accentColor}; font-size: 15px; font-weight: 600; text-decoration: none;">
                              ${createContactDto.email}
                            </a>
                            <div style="margin-top: 5px;">
                              <a href="mailto:${createContactDto.email}" style="background-color: ${accentColor}; color: white; padding: 6px 12px; border-radius: 4px; font-size: 12px; font-weight: 500; text-decoration: none; display: inline-block;">
                                Direct Reply
                              </a>
                            </div>
                          </td>
                        </tr>
                      </table>
                    </div>
                    
                    <!-- Message -->
                    <div style="margin-bottom: 30px;">
                      <h3 style="color: ${primaryColor}; font-size: 16px; font-weight: 600; margin: 0 0 20px 0; text-transform: uppercase; letter-spacing: 1px;">
                        <span style="background-color: ${primaryColor}; color: white; padding: 5px 10px; border-radius: 3px;">Message Content</span>
                      </h3>
                      
                      <div class="message-container" style="background-color: #ffffff; border: 1px solid ${borderColor}; border-radius: 6px; padding: 25px; line-height: 1.8;">
                        <div style="color: ${textPrimary}; font-size: 15px; white-space: pre-wrap; font-family: 'Georgia', serif;">
                          ${createContactDto.message}
                        </div>
                      </div>
                    </div>
                    
                    <!-- Quick Actions -->
                    <div style="background-color: #f8fafc; border: 1px solid ${borderColor}; border-radius: 6px; padding: 25px; margin-top: 40px;">
                      <h4 style="color: ${primaryColor}; font-size: 16px; font-weight: 600; margin: 0 0 15px 0; text-align: center;">
                        Quick Actions
                      </h4>
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td align="center" style="padding: 10px;">
                            <a href="mailto:${createContactDto.email}?subject=Re: ${encodeURIComponent(createContactDto.subject)}" class="action-button" style="background-color: ${accentColor}; color: #ffffff; padding: 12px 30px; border-radius: 4px; text-decoration: none; font-size: 14px; font-weight: 600; display: inline-block; min-width: 180px;">
                              ✉ Reply to Sender
                            </a>
                          </td>
                          <td align="center" style="padding: 10px;">
                            <a href="mailto:${createContactDto.email}?subject=Thank you for contacting us&body=Dear ${createContactDto.name.split(' ')[0]}," class="action-button" style="background-color: ${successColor}; color: #ffffff; padding: 12px 30px; border-radius: 4px; text-decoration: none; font-size: 14px; font-weight: 600; display: inline-block; min-width: 180px;">
                              ✓ Send Acknowledgement
                            </a>
                          </td>
                        </tr>
                      </table>
                    </div>
                    
                  </td>
                </tr>
                
                <!-- Footer -->
                <tr>
                  <td class="footer" style="padding: 30px 40px; background-color: ${primaryColor}; color: #ffffff;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                      <tr>
                        <td style="text-align: center;">
                          <p style="font-size: 12px; color: #cbd5e0; margin: 0 0 10px 0; line-height: 1.6;">
                            This message was automatically generated from the contact form on your website.<br>
                            Please respond within 24-48 business hours for optimal customer service.
                          </p>
                          <p style="font-size: 11px; color: #a0aec0; margin: 0; padding-top: 15px; border-top: 1px solid rgba(255, 255, 255, 0.1);">
                            © ${new Date().getFullYear()} Corporate Business Solutions. All rights reserved.<br>
                            This is an automated notification - please do not reply to this email.
                          </p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
                
              </table>
              <!-- End Email Card -->
              
            </td>
          </tr>
        </table>
        <!-- End Main Container -->
      </body>
      </html>
    `;
  }

  async create(createContactDto: CreateContactDto) {
    const from = this.configService.get<string>('EMAIL_USER');
    const adminTo = this.configService.get<string>('EMAIL_TO');
    const companyName = this.configService.get<string>('COMPANY_NAME', 'Our Company');

    if (!from) throw new Error('EMAIL_USER missing');
    if (!adminTo) throw new Error('EMAIL_TO missing');

    try {
      const emailHtml = this.generateEmailTemplate(createContactDto);
      
      const adminMail = await this.transporter.sendMail({
        from: `"Website Contact Form" <${from}>`,
        to: adminTo,
        subject: `New Contact: ${createContactDto.subject} - From: ${createContactDto.name}`,
        html: emailHtml,
        replyTo: createContactDto.email,
        headers: {
          'X-Priority': '3',
          'Importance': 'Normal',
          'X-Mailer': 'Corporate Contact System'
        }
      });

      console.log('Contact notification sent: %s', adminMail.messageId);

      // Optional: Send auto-reply to the sender
      try {
        const autoReplyHtml = this.generateAutoReplyTemplate(createContactDto, companyName);
        await this.transporter.sendMail({
          from: `"${companyName}" <${from}>`,
          to: createContactDto.email,
          subject: `Thank you for contacting ${companyName}`,
          html: autoReplyHtml,
          headers: {
            'X-Priority': '5',
            'Importance': 'Low',
            'X-Auto-Response-Suppress': 'OOF, AutoReply'
          }
        });
        console.log('Auto-reply sent to: %s', createContactDto.email);
      } catch (autoReplyError) {
        console.warn('Auto-reply failed:', autoReplyError);
      }

    } catch (error) {
      console.error('Error sending contact email:', error);
      throw error;
    }

    return {
      message: 'Your message has been sent successfully! You will receive a confirmation email shortly.',
      status: 'success',
      timestamp: new Date().toISOString()
    };
  }

  private generateAutoReplyTemplate(createContactDto: CreateContactDto, companyName: string): string {
    const date = new Date();
    const expectedResponseDate = new Date(date.setDate(date.getDate() + 2));
    const responseDateStr = expectedResponseDate.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Thank You for Contacting Us</title>
        <style>
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f7fafc;
            color: #2d3748;
            line-height: 1.6;
          }
          @media only screen and (max-width: 600px) {
            .container {
              width: 100% !important;
              padding: 20px !important;
            }
          }
        </style>
      </head>
      <body>
        <table width="100%" cellpadding="0" cellspacing="0" border="0" style="padding: 40px 15px; background-color: #f7fafc;">
          <tr>
            <td align="center">
              <table width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; overflow: hidden; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);">
                <tr>
                  <td style="padding: 40px; background: linear-gradient(135deg, #1a365d 0%, #2c5282 100%); color: white; text-align: center;">
                    <h1 style="margin: 0; font-size: 28px; font-weight: 600;">Thank You</h1>
                    <p style="margin: 10px 0 0 0; font-size: 16px; opacity: 0.9;">We have received your message</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 40px;">
                    <p style="margin-bottom: 20px;">Dear ${createContactDto.name},</p>
                    
                    <p style="margin-bottom: 20px;">Thank you for contacting <strong>${companyName}</strong>. We have successfully received your inquiry regarding:</p>
                    
                    <div style="background-color: #edf2f7; padding: 15px; border-left: 4px solid #3182ce; margin: 20px 0; border-radius: 4px;">
                      <strong>Subject:</strong> ${createContactDto.subject}<br>
                      <strong>Received:</strong> ${new Date().toLocaleString()}
                    </div>
                    
                    <p style="margin-bottom: 20px;">A member of our team will review your message and respond to you within <strong>1-2 business days</strong>. We strive to respond to all inquiries by <strong>${responseDateStr}</strong>.</p>
                    
                    <div style="background-color: #f0fff4; border: 1px solid #c6f6d5; border-radius: 6px; padding: 20px; margin: 30px 0;">
                      <h3 style="margin-top: 0; color: #276749;">What happens next?</h3>
                      <ul style="padding-left: 20px;">
                        <li>Your inquiry has been assigned a reference number</li>
                        <li>Our team will assess your request</li>
                        <li>You'll receive a personalized response via email</li>
                      </ul>
                    </div>
                    
                    <p>If you need immediate assistance, please don't hesitate to call our customer service line.</p>
                    
                    <p style="margin-top: 30px;">Best regards,<br>
                    <strong>The ${companyName} Team</strong></p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 20px 40px; background-color: #1a202c; color: #a0aec0; font-size: 12px; text-align: center;">
                    <p style="margin: 0;">This is an automated response. Please do not reply to this email.</p>
                    <p style="margin: 10px 0 0 0;">© ${new Date().getFullYear()} ${companyName}. All rights reserved.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;
  }
}

