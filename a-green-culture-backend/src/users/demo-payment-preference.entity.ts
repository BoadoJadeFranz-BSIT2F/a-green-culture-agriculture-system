import { Entity, PrimaryColumn, Column, OneToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';

// Only fictitious provider choices are stored. No account numbers or credentials.
@Entity('demo_payment_preferences')
export class DemoPaymentPreference {
  @PrimaryColumn({type:'int'}) userId: number;
  @Column({type:'varchar',length:40,nullable:true}) bankProvider: string | null;
  @Column({type:'varchar',length:40,nullable:true}) walletProvider: string | null;
  @OneToOne(() => User,{onDelete:'CASCADE',nullable:false})
  @JoinColumn({name:'userId'}) user: User;
}
