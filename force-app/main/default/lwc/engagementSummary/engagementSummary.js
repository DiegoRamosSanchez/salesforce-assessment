import { LightningElement, api, wire, track } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import getEngagementData from '@salesforce/apex/EngagementSummaryController.getEngagementData';
import createFollowUpTask from '@salesforce/apex/EngagementSummaryController.createFollowUpTask';

export default class EngagementSummary extends LightningElement {
    @api recordId;
    @track data;
    @track error;
    @track isLoading = false;

    @wire(getEngagementData, { engagementId: '$recordId' })
    wiredData({ error, data }) {
        if (data) {
            this.data = data;
            this.error = undefined;
        } else if (error) {
            this.error = error;
            this.data = undefined;
        }
    }

    handleFollowUp() {
        this.isLoading = true;
        createFollowUpTask({
            engagementId: this.recordId,
            engagementName: this.data.engagementName
        })
        .then(() => {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Success',
                message: 'Follow-up Call created successfully!',
                variant: 'success'
            }));
            this.isLoading = false;
        })
        .catch(error => {
            this.dispatchEvent(new ShowToastEvent({
                title: 'Error',
                message: error.body.message,
                variant: 'error'
            }));
            this.isLoading = false;
        });
    }
}