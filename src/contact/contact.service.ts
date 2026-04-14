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

    if (!from) throw new Error('EMAIL_USER not configured');
    if (!adminTo) throw new Error('EMAIL_TO not configured');
    if (!this.transporter) throw new Error('Email transporter not initialized');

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
