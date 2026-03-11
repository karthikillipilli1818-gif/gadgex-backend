import { Controller, Post, Body } from '@nestjs/common';
import { PaymentService } from './payment.service';

@Controller('payment')
export class PaymentController {

  constructor(private paymentService: PaymentService) {}

  @Post('create-order')
  createOrder(@Body() body: any) {
    return this.paymentService.createOrder(body.amount);
  }
  @Post('verify')
verifyPayment(@Body() body: any) {
  return this.paymentService.verifyPayment(body);
}
}