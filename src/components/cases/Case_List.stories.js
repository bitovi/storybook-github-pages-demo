import CaseList from './Case_List.vue';

export default {
  title: 'Cases / CaseList',
  component: CaseList,
};

const Template = (args) => ({
  components: { CaseList },
  setup: () => ({ args }),
  template: '<CaseList v-bind="args" />',
});

export const Default = Template.bind({});
Default.args = {
  cases: [
    { number: 100128, title: 'Payroll export is missing reimbursements' },
    { number: 100245, title: 'Customer portal sign-in loop on Safari' },
    { number: 100317, title: 'Incorrect tax calculation for Canadian orders' },
    { number: 100422, title: 'Search indexing job stalls overnight' },
    { number: 100503, title: 'Refund emails are sent twice for partial credits' },
    { number: 100618, title: 'Dashboard widgets overlap on smaller laptops' },
  ],
};

export const Filtered = Template.bind({});
Filtered.args = {
  ...Default.args,
  initialSearch: '1004',
};
